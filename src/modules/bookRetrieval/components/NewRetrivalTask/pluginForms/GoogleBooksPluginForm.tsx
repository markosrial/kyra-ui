import type { PluginRetrievalParams } from '@/clients/catalog/BookRetrievalDtos';
import { PluginSources } from '@/modules/bookRetrieval/constants/PluginSource';
import GenreMultiSelect from '@/modules/catalog/components/Inputs/GenreMultiSelect';
import LocaleSelect from '@/modules/common/components/Inputs/LocaleSelect';
import type { Locale } from '@/modules/common/constants/Locale';
import { Button, Group, Stack, Text, TextInput } from '@mantine/core';
import { formRootRule, useForm } from '@mantine/form';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

type GoogleBooksPluginFormProps = {
  loading: boolean;
  onSubmit: (data: PluginRetrievalParams) => void;
};

type GoogleBooksFormValues = {
  params: {
    author: string;
    subjects: string[];
    language?: Locale | '';
  };
};

function GoogleBooksPluginForm({ loading, onSubmit }: GoogleBooksPluginFormProps) {
  const { t } = useRetrievalI18N();
  const { t: tc } = useCommonI18N();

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
            ? t('GoogleBooksPluginForm.validations.authorsRequired')
            : null,
      },
    },
  });

  const onSubmitTask = (value: GoogleBooksFormValues) => {
    const data = {
      source: PluginSources.GOOGLE,
      params: {
        ...value.params,
        language: value.params.language?.trim() || undefined,
      },
    };
    onSubmit(data);
  };

  return (
    <form onSubmit={form.onSubmit((values) => onSubmitTask(values))}>
      <Stack>
        <TextInput
          {...form.getInputProps('params.author')}
          label={t('GoogleBooksPluginForm.label.author')}
          placeholder={t('GoogleBooksPluginForm.placeholder.author')}
        />
        <GenreMultiSelect
          {...form.getInputProps('params.subjects')}
          label={t('GoogleBooksPluginForm.label.genres')}
          placeholder={t('GoogleBooksPluginForm.placeholder.genres')}
        />
        <LocaleSelect
          {...form.getInputProps('params.language')}
          label={t('GoogleBooksPluginForm.label.language')}
          placeholder={t('GoogleBooksPluginForm.placeholder.language')}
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
          <Button type="submit" loading={loading}>
            {tc('actions.confirm')}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

export default GoogleBooksPluginForm;
