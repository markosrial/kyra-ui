import useLoadTrackingOptionsEffect from '@/modules/tracking/hooks/useLoadTrackingOptionsEffect';
import { Card, Container, Group, Stack, Text, Title } from '@mantine/core';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
import TrackerStatsSection from '@/modules/tracking/components/TrackingStats/TrackerStatsSection';
import DonutStatsBanner from '@/modules/tracking/components/TrackingStats/DonutStatsBanner';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';
import TrackerDiaryContent from '@/modules/tracking/components/TrackerDiaryContent/TrackerDiaryContent';

function TrackerDiaryPage() {
  // Load Tracker Diary Page required options
  useLoadTrackingOptionsEffect();

  const { t } = useTrackingI18N();

  return (
    <BaseLayout className="p-md">
      <BaseLayout.Header>
        <Container mb="lg">
          <Group justify="space-between" align="start" mb="md">
            <Stack gap="0">
              <Title order={1} fw={300} c="dark">
                {t('TrackersPage.title')}
              </Title>
              <Text c="dimmed" size="sm">
                {t('TrackersPage.subtitle')}
              </Text>
            </Stack>
            <Stack gap="0" justify="end">
              <TrackerStatsSection />
            </Stack>
          </Group>
          <Group>
            <DonutStatsBanner />
          </Group>
        </Container>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <Container className="h-100">
          <Card shadow="xs" padding="md" radius="md" h="100%" withBorder bg="bookish.1" bd="solid 1px bookish.9">
            <TrackerDiaryContent />
          </Card>
        </Container>
      </BaseLayout.Main>
    </BaseLayout>
  );
}

export default TrackerDiaryPage;
