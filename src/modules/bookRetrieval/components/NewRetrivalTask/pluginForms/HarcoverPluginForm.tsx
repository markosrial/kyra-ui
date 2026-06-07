import type { PluginRetrievalParams } from '@/clients/catalog/BookRetrievalDtos';
import { PluginSources } from '@/modules/bookRetrieval/constants/PluginSource';
import { useForm } from '@mantine/form';
import { Button, Group, Stack, TextInput } from '@mantine/core';
import HardcoverQueryTypeSelect from '@/modules/bookRetrieval/components/Inputs/HardcoverQueryTypeSelect';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

type HardcoverPluginFormProps = {
  loading: boolean;
  onSubmit: (data: PluginRetrievalParams) => void;
};

type HardcoverFormValues = {
  queryType: string;
  query: string;
};

const HardcoverPluginForm = ({ loading, onSubmit }: HardcoverPluginFormProps) => {
  const { t } = useRetrievalI18N();
  const { t: tc } = useCommonI18N();

  const form = useForm({
    initialValues: {
      queryType: 'DEFAULT',
      query: '',
    } satisfies HardcoverFormValues,
    validate: {
      queryType: (value) => !value.trim() && t('HardcoverPluginForm.validations.queryTypeRequired'),
      query: (value) => !value.trim() && t('HardcoverPluginForm.validations.queryRequired'),
    },
  });

  const handleRunTask = (value: HardcoverFormValues) => {
    const data = {
      source: PluginSources.HARDCOVER,
      params: {
        ...value,
        queryType: [value.queryType],
      },
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={form.onSubmit((values) => handleRunTask(values))}>
      <Stack>
        <Group grow preventGrowOverflow={false} wrap="nowrap">
          <HardcoverQueryTypeSelect
            {...form.getInputProps('queryType')}
            label={t('HardcoverPluginForm.label.queryType')}
            required
            allowDeselect={false}
            w="0"
          />
          <TextInput
            {...form.getInputProps('query')}
            label={t('HardcoverPluginForm.label.query')}
            placeholder={t('HardcoverPluginForm.placeholder.query')}
            required
          />
        </Group>
        <Group justify="flex-end" mt="md">
          <Button type="submit" loading={loading}>
            {tc('actions.confirm')}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export default HardcoverPluginForm;
