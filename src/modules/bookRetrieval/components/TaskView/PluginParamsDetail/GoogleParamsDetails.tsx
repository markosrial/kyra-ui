import type { GoogleBooksRetrievalParams } from '@/clients/catalog/BookRetrievalDtos';
import { Group, Stack, Text } from '@mantine/core';
import { useMemo } from 'react';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';

type GoogleParamsDetailsProps = {
  params: GoogleBooksRetrievalParams;
};

const isEmpty = (params: GoogleBooksRetrievalParams): boolean => {
  if (params == null) {
    return true;
  }

  const { author, subjects, language } = params;

  if (!author && (!subjects || subjects.length === 0) && !language) {
    return true;
  }

  return false;
};

function GoogleParamsDetails({ params }: GoogleParamsDetailsProps) {
  const { t } = useRetrievalI18N();
  const enumIntl = useEnumIntl();

  const empty = useMemo(() => isEmpty(params), [params]);

  if (empty) {
    return (
      <Stack gap={4}>
        <Text c="dimmed">{t('RetrievalTasks.labels.noSearchParams')}</Text>
      </Stack>
    );
  }

  return (
    <Stack gap={4}>
      {params.author && (
        <Group gap="xs">
          <Text fw={500} size="sm">
            {t('GoogleBooksPluginForm.label.author')}:
          </Text>
          <Text size="sm">{params.author}</Text>
        </Group>
      )}
      {params.subjects && params.subjects.length > 0 && (
        <Group gap="xs">
          <Text fw={500} size="sm">
            {t('GoogleBooksPluginForm.label.genres')}:
          </Text>
          <Text size="sm">{params.subjects.map((s) => enumIntl('enums.genres', s)).join(', ')}</Text>
        </Group>
      )}
      {params.language && (
        <Group gap="xs">
          <Text fw={500} size="sm">
            {t('GoogleBooksPluginForm.label.language')}:
          </Text>
          <Text size="sm">{enumIntl('enums.locales', params.language)}</Text>
        </Group>
      )}
    </Stack>
  );
}

export default GoogleParamsDetails;
