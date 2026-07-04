import type { HardcoverRetrievalParams } from '@/clients/catalog/BookRetrievalDtos';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { useMemo } from 'react';
import { Group, Stack, Text } from '@mantine/core';

type HardcoverParamsDetailsProps = {
  params: HardcoverRetrievalParams;
};

const isEmpty = (params: HardcoverRetrievalParams): boolean => {
  if (params == null) {
    return true;
  }

  const { queryType, query } = params;

  if (!query && !queryType) {
    return true;
  }

  return false;
};

function HardcoverParamsDetails({ params }: HardcoverParamsDetailsProps) {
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
      {params.queryType && params.queryType.length > 0 && (
        <Group gap="xs">
          <Text fw={500} size="sm">
            {t('HardcoverPluginForm.label.queryType')}:
          </Text>
          <Text size="sm">{params.queryType.map((qt) => enumIntl('enums.hardcoverQueryTypes', qt)).join(', ')}</Text>
        </Group>
      )}
      {params.query && (
        <Group gap="xs">
          <Text fw={500} size="sm">
            {t('HardcoverPluginForm.label.query')}:
          </Text>
          <Text size="sm">{params.query}</Text>
        </Group>
      )}
    </Stack>
  );
}

export default HardcoverParamsDetails;
