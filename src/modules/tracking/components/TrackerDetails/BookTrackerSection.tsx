import { useMyTrackerByBookQuery } from '@/modules/tracking/queries/useMyTrackerByBookQuery';
import { Container, Grid, Group, Image, Stack, Text } from '@mantine/core';
import AddTracker from '@/modules/tracking/components/AddTracker/AddTracker';
import UpdateTracker from '@/modules/tracking/components/UpdateTracker/UpdateTracker';
import TrackerDiscardButton from '@/modules/tracking/components/TrackerActions/TrackerDiscardButton';
import TrackerDetailsCard from '@/modules/tracking/components/TrackerDetails/TrackerDetailsCard';
import TrackerRatingsCard from '@/modules/tracking/components/TrackerDetails/TrackerRatingsCard';
import TrackerFavsCard from '@/modules/tracking/components/TrackerDetails/TrackerFavsCard';

import noData from '@/assets/images/texting-brot.svg';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';

function BookTrackerSection({ bookId, bookTitle }: { bookId: string; bookTitle: string }) {
  const { data } = useMyTrackerByBookQuery(bookId);

  const { t } = useTrackingI18N();

  if (!data) {
    return (
      <Container>
        <Stack className="py-md" align="center" justify="center" gap="md">
          <Group>
            <Image src={noData} h={200} alt="No review" />
          </Group>
          <Group c="bookish.9">
            <Text size="md">{t('BookTrackerSection.noDataText')}</Text>
          </Group>
          <Group>
            <AddTracker bookId={bookId} bookTitle={bookTitle} />
          </Group>
        </Stack>
      </Container>
    );
  }

  return (
    <>
      <Stack mt="xl" mb="xl">
        <Group justify="space-between" pl="xl" pr="xl">
          <Text size="xl" c="wine.9" tt="uppercase">
            {t('BookTrackerSection.title')}
          </Text>
          <Group gap={0}>
            <UpdateTracker tracker={data} />
            <TrackerDiscardButton trackerId={data.id} variant="subtle" radius="md" c="wine.9" size="xs" />
          </Group>
        </Group>
        <Grid pl="xl" pr="xl" justify="center">
          <Grid.Col span={{ xs: 12, sm: 6 }}>
            <TrackerDetailsCard tracker={data} />
          </Grid.Col>
          <Grid.Col span={{ xs: 12, sm: 6 }}>
            <TrackerRatingsCard tracker={data} />
          </Grid.Col>
          <Grid.Col span={{ xs: 12, sm: 6 }}>
            <TrackerFavsCard tracker={data} />
          </Grid.Col>
        </Grid>
      </Stack>
    </>
  );
}

export default BookTrackerSection;
