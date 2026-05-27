import type { PluginRetrievalParams } from '@/clients/catalog/BookRetrievalDtos.ts';
import { PluginSources } from '@/modules/bookRetrieval/constants/PluginSource.ts';
import GenreMultiSelect from '@/modules/catalog/components/Inputs/GenreMultiSelect';
import LocaleSelect from '@/modules/common/components/Inputs/LocaleSelect.tsx';
import type { Locale } from '@/modules/common/constants/Locale.ts';
import { Button, Group, Stack, Text, TextInput } from '@mantine/core';
import { formRootRule, useForm } from '@mantine/form';

type GoogleBooksPluginFormProps = {
  loading: boolean,
  onSubmit: (data: PluginRetrievalParams) => void,
}

type GoogleBooksFormValues = {
  params: {
    author: string,
    subjects: string[],
    language: Locale | '',
  }
}

function GoogleBooksPluginForm({ loading, onSubmit }: GoogleBooksPluginFormProps) {
  const form = useForm({
    initialValues: {
      params: {
        author: '',
        subjects: [],
        language: '',
      },
    } satisfies GoogleBooksFormValues,
    validate: {
      params: {
        [formRootRule]: (value) =>
          !value.author.trim() && value.subjects.length === 0 && !value.language.trim()
            ? 'At least one filter is required'
            : null,
      },
    },
  });

  const onSubmitTask = (value: GoogleBooksFormValues) => {
    const data = {
      source: PluginSources.GOOGLE,
      params: value.params,
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={form.onSubmit((values) => onSubmitTask(values))}>
      <Stack>
        <TextInput
          {...form.getInputProps('params.author')}
          label="Author"
          placeholder="Enter author"
        />
        <GenreMultiSelect
          {...form.getInputProps('params.subjects')}
          label="Subjects"
          placeholder="Enter subjects"
        />
        <LocaleSelect
          {...form.getInputProps('params.language')}
          label="Language"
          placeholder="Enter language"
          clearable
        />
        <Group justify="space-between" mt="md">
          {form.errors.params ? (
            <Text c="red" mt={5} fz="sm">
              {form.errors.params}
            </Text>
          ) : (
            <span />
          )}
          <Button type="submit" loading={loading}>Run</Button>
        </Group>
      </Stack>
    </form>
  );
};

export default GoogleBooksPluginForm;
