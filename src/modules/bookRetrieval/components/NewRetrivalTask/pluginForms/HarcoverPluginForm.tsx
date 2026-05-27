import type { PluginRetrievalParams } from '@/clients/catalog/BookRetrievalDtos.ts';
import { PluginSources } from '@/modules/bookRetrieval/constants/PluginSource.ts';
import { useForm } from '@mantine/form';
import { Button, Group, Stack, TextInput } from '@mantine/core';
import HardcoverQueryTypeSelect from '@/modules/bookRetrieval/components/Inputs/HardcoverQueryTypeSelect';

type HardcoverPluginFormProps = {
  loading: boolean,
  onSubmit: (data: PluginRetrievalParams) => void,
}

type HardcoverFormValues = {
  queryType: string,
  query: string,
}

const HardcoverPluginForm = ({loading, onSubmit}: HardcoverPluginFormProps) => {

  const form = useForm({
    initialValues: {
      queryType: 'DEFAULT',
      query: '',
    } satisfies HardcoverFormValues,
    validate: {
      queryType: (value) => !value.trim() && 'Query type is required',
      query: (value) => !value.trim() && 'Query string is required',
    },
  });

  const handleRunTask = (value: HardcoverFormValues) => {
    const data = {
      source: PluginSources.HARDCOVER,
      params: {
        ...value,
        queryType: [value.queryType],
      }
    }
    onSubmit(data);
  }

  return (
    <form onSubmit={form.onSubmit((values) => handleRunTask(values))}>
      <Stack>
        <Group grow preventGrowOverflow={false} wrap="nowrap">
          <HardcoverQueryTypeSelect
            {...form.getInputProps('queryType')}
            label="Query Type"
            placeholder="Select query type"
            required
            allowDeselect={false}
            w="0"
          />
          <TextInput
            {...form.getInputProps('query')}
            label="Query"
            placeholder="Enter search query"
            required
          />
        </Group>
        <Group justify="flex-end" mt="md">
          <Button type="submit" loading={loading}>Run</Button>
        </Group>
      </Stack>
    </form>
  );
};

export default HardcoverPluginForm;