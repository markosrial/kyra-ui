import { UserRoles } from '@/clients/keycloak/RoleEnum.ts';
import useUserHasRole from '@/modules/auth/hooks/useUserHasRole.ts';
import NewRetrievalTaskWrapper
  from '@/modules/bookRetrieval/components/NewRetrivalTask/NewRetrievalTaskWrapper.tsx';
import ActiveTasksView from '@/modules/bookRetrieval/components/TaskView/ActiveTasksView.tsx';
import RecentFinishedTasksView
  from '@/modules/bookRetrieval/components/TaskView/RecentFinishedTasksView.tsx';
import useLoadRetrievalOptionsEffect
  from '@/modules/bookRetrieval/hooks/useLoadRetrievalOptionsEffect.ts';
import useLoadCatalogOptionsEffect from '@/modules/catalog/hooks/useLoadCatalogOptionsEffect.ts';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout.tsx';
import {
  Button,
  ButtonGroup,
  Container,
  Drawer,
  Group,
  ScrollArea,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconReload } from '@tabler/icons-react';

const RetrievalTasksPage = () => {


  const executeTasks = useUserHasRole(UserRoles.EXECUTE_RETRIEVAL_TASKS);

  //  Load Retrieval Task Page required options
  useLoadCatalogOptionsEffect();
  useLoadRetrievalOptionsEffect();

  return (
    <BaseLayout className="p-md">
      <Drawer opened={false} onClose={() => null} />
      <BaseLayout.Header>
        <Container mb="lg">
          <Group justify="space-between" align="center" mb="md">
            <Stack gap="0">
              <Title order={1} fw={300} c="dark">
                Retrieval tasks
              </Title>
              <Text c="dimmed" size="sm">
                Track active retrieval tasks and check recent finished runs.
              </Text>
            </Stack>
            {
              executeTasks && (
                <Stack align="flex-end" gap="xs">
                  <ButtonGroup>
                    <NewRetrievalTaskWrapper/>
                    <Button p="xs" variant="transparent" c="wine.8" onClick={() => null}
                            leftSection={<IconReload size={16} />}>
                      Refresh
                    </Button>
                  </ButtonGroup>
                </Stack>
              )
            }
          </Group>
        </Container>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <ScrollArea className="h-100">
          <Container mb="sm">
            <Group justify="flex-end">
              <Text c="dimmed" size="xs">
                Last refresh: 5 minutes ago.
              </Text>
            </Group>
          </Container>
          <Container mb="lg">
            <ActiveTasksView />
          </Container>
          <Container mb="lg">
            <RecentFinishedTasksView />
          </Container>
        </ScrollArea>
      </BaseLayout.Main>
    </BaseLayout>
  );

};

export default RetrievalTasksPage;
