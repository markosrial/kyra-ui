import BookDraftsSearch from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsSearch';
import { useSearchBookDrafts } from '@/modules/bookRetrieval/queries/useSearchBookDrafts';
import { Button, Container, Group, Stack, Text, Title } from '@mantine/core';
import { IconReload } from '@tabler/icons-react';
import { keepPreviousData } from '@tanstack/react-query';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
import useDraftsSearch from '@/modules/bookRetrieval/store/useDraftsSearch';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

const BookDraftsPage = () => {
  const { page, size } = useDraftsSearch();

  const { t } = useRetrievalI18N();
  const { t: tc } = useCommonI18N();

  const { data, isFetching, isLoadingError, error, refetch } = useSearchBookDrafts({
    page,
    size,
    placeholderData: keepPreviousData,
  });

  return (
    <BaseLayout className="p-md">
      <BaseLayout.Header>
        <Container mb="lg">
          <Group justify="space-between" align="center" mb="md">
            <Stack gap="0">
              <Title order={1} fw={300} c="dark">
                {t('BookDraftsPage.title')}
              </Title>
              <Text c="dimmed" size="sm">
                {t('BookDraftsPage.subtitle')}
              </Text>
            </Stack>
            {!isLoadingError && (
              <Button
                variant="transparent"
                c="wine.8"
                leftSection={<IconReload size={16} />}
                loading={false}
                disabled={false}
                onClick={() => refetch()}
              >
                {tc('actions.refresh')}
              </Button>
            )}
          </Group>
        </Container>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <Container className="h-100">
          <BookDraftsSearch data={data} isFetching={isFetching} isLoadingError={isLoadingError} error={error} />
        </Container>
      </BaseLayout.Main>
    </BaseLayout>
  );
};

export default BookDraftsPage;
