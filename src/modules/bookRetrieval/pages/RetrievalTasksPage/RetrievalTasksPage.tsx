import { UserRoles } from '@/clients/keycloak/RoleEnum';
import useUserHasRole from '@/modules/auth/hooks/useUserHasRole';
import NewRetrievalTaskWrapper from '@/modules/bookRetrieval/components/NewRetrivalTask/NewRetrievalTaskWrapper';
import ActiveTasksView from '@/modules/bookRetrieval/components/TaskView/ActiveTasksView';
import RecentFinishedTasksView from '@/modules/bookRetrieval/components/TaskView/RecentFinishedTasksView';
import useLoadRetrievalOptionsEffect from '@/modules/bookRetrieval/hooks/useLoadRetrievalOptionsEffect';
import useLoadCatalogOptionsEffect from '@/modules/catalog/hooks/useLoadCatalogOptionsEffect';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
import { ButtonGroup, Container, Group, ScrollArea, Stack, Text, Title } from '@mantine/core';
import RefreshTasksButton from '@/modules/bookRetrieval/components/TaskView/RefreshTasksButton';
import LastUpdated from '@/modules/common/components/Dates/LastUpdated';
import { useState } from 'react';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';

const RetrievalTasksPage = () => {
  const [lastUpdate, setLastUpdate] = useState<number | null>(null);

  const executeTasks = useUserHasRole(UserRoles.EXECUTE_RETRIEVAL_TASKS);

  const { t } = useRetrievalI18N();

  //  Load Retrieval Task Page required options
  useLoadCatalogOptionsEffect();
  useLoadRetrievalOptionsEffect();

  return (
    <BaseLayout className="p-md">
      <BaseLayout.Header>
        <Container mb="lg">
          <Group justify="space-between" align="center" mb="md">
            <Stack gap="0">
              <Title order={1} fw={300} c="dark">
                {t('RetrievalTasksPage.title')}
              </Title>
              <Text c="dimmed" size="sm">
                {t('RetrievalTasksPage.subtitle')}
              </Text>
            </Stack>
            {executeTasks && (
              <Stack align="flex-end" gap="xs">
                <ButtonGroup>
                  <NewRetrievalTaskWrapper />
                  <RefreshTasksButton variant="transparent" c="wine.8" />
                </ButtonGroup>
              </Stack>
            )}
          </Group>
        </Container>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <ScrollArea className="h-100">
          {lastUpdate && (
            <Container mb="sm">
              <Group justify="flex-end">
                <Text c="dimmed" size="xs">
                  <LastUpdated timestamp={lastUpdate} />
                </Text>
              </Group>
            </Container>
          )}
          <Container mb="lg">
            <ActiveTasksView />
          </Container>
          <Container mb="lg">
            <RecentFinishedTasksView setLastUpdate={setLastUpdate} />
          </Container>
        </ScrollArea>
      </BaseLayout.Main>
    </BaseLayout>
  );
};

export default RetrievalTasksPage;
