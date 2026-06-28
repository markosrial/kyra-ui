import { Badge, Box, Drawer, Group, List, Paper, Progress, ScrollArea, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconBookmark, IconBooks, IconCategory, IconUser } from '@tabler/icons-react';

import classes from './TrackerStatsDrawer.module.scss';
import type { TrackerStatsDto } from '@/clients/catalog/TrackingDtos';
import { useMemo } from 'react';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { useTranslation } from 'react-i18next';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';

type TrackerStatsDrawerProps = {
  stats?: TrackerStatsDto;
  opened: boolean;
  close: () => void;
};

function TrackerStatsDrawer({ stats, opened, close }: TrackerStatsDrawerProps) {
  const enumIntl = useEnumIntl();
  const { i18n } = useTranslation();
  const { t } = useTrackingI18N();

  const statsData = useMemo(() => {
    if (!stats) {
      return null;
    }

    return {
      bookByMonth: 1,
      readProgressPercent: Math.round(((stats.statuses['FINISHED'] * 100) / 12) * 100) / 100,
      finishedBooks: stats.statuses['FINISHED'],
      readingBooks: stats.statuses['READING'],
      sortedAuthors: Object.entries(stats.authors)
        .sort(([, a], [, b]) => b - a)
        .map(([author, count]) => ({
          label: author,
          count,
        })),
      sortedGenres: Object.entries(stats.genres)
        .sort(([, a], [, b]) => b - a)
        .map(([genre, count]) => ({
          label: enumIntl('enums.genres', genre),
          count,
        })),
      sortedTropes: Object.entries(stats.tropes)
        .sort(([, a], [, b]) => b - a)
        .map(([trope, count]) => ({
          label: enumIntl('enums.tropes', trope),
          count,
        })),
    };
  }, [stats, enumIntl]);

  if (!statsData) {
    return null;
  }

  return (
    <Drawer
      classNames={{
        content: classes.content,
        body: classes.body,
      }}
      offset={8}
      position="right"
      radius="md"
      opened={opened}
      onClose={close}
      title={t('TrackerStatsDrawer.title')}
    >
      <Stack className={classes.stack} align="stretch" justify="space-between" gap="md">
        <ScrollArea>
          <Stack gap={0}>
            <Group>
              <Text fw={500} fz="sm" c="wine.9">
                {t('TrackerStatsDrawer.challengeSection.title')}
              </Text>
            </Group>
            <Group w="100%">
              <Paper withBorder className={classes.card} mt={20}>
                <ThemeIcon bg="wine.9" className={classes.icon} size={60} radius={60}>
                  <IconBooks size={32} stroke={1.5} />
                </ThemeIcon>

                <Text ta="center" fw={700} className={classes.title}>
                  {t('TrackerStatsDrawer.challengeSection.message')}
                </Text>
                <Text c="dimmed" ta="center" fz="sm">
                  {t('TrackerStatsDrawer.challengeSection.description')}
                </Text>

                <Group justify="space-between" mt="xs">
                  <Text fz="sm" c="dimmed">
                    {t('TrackerStatsDrawer.challengeSection.progress')}
                  </Text>
                  <Text fz="sm" c="dimmed">
                    {new Intl.NumberFormat(i18n.language, {
                      maximumFractionDigits: 2,
                    }).format(statsData.readProgressPercent)}
                    %
                  </Text>
                </Group>

                <Progress value={Number(statsData.readProgressPercent)} mt={5} color="wine.9" aria-label="Progress" />

                <Group justify="space-between" mt="md">
                  <Text c="dark" fz="sm">
                    {t('TrackerStatsDrawer.challengeSection.progressMessage', { count: statsData.finishedBooks })}
                  </Text>
                  <Badge size="sm" color="wine.9">
                    {t('TrackerStatsDrawer.challengeSection.readingBadge', { count: statsData.readingBooks })}
                  </Badge>
                </Group>
              </Paper>
            </Group>
          </Stack>
          <Box mt="xl" />
          {!!stats && (
            <Stack gap="xl">
              <Group mt={0}>
                <Text fw={500} fz="sm" c="wine.9">
                  {t('TrackerStatsDrawer.favsSection.title')}
                </Text>
              </Group>
              <Paper p="xs" withBorder>
                <Group justify="space-between" c="gray.7">
                  <Text size="xs" fw={700} c="dimmed" className={classes.title}>
                    {t('TrackerStatsDrawer.favsSection.top10Authors')}
                  </Text>
                  <IconUser size={22} stroke={1.5} />
                </Group>
                <Group>
                  <Group mt="xs">
                    <List listStyleType="none">
                      {statsData.sortedAuthors.map(({ label, count }) => (
                        <List.Item
                          key={label}
                          icon={
                            <Badge circle color="bookish.6">
                              {count}
                            </Badge>
                          }
                        >
                          <Text size="sm" c="dark.9">
                            {label}
                          </Text>
                        </List.Item>
                      ))}
                    </List>
                  </Group>
                </Group>
              </Paper>
              <Paper p="xs" withBorder>
                <Group justify="space-between" c="gray.7">
                  <Text size="xs" fw={700} c="dimmed" className={classes.title}>
                    {t('TrackerStatsDrawer.favsSection.top10Genres')}
                  </Text>
                  <IconCategory size={22} stroke={1.5} />
                </Group>
                <Group mt="xs">
                  <List listStyleType="none">
                    {statsData.sortedGenres.map(({ label, count }) => (
                      <List.Item
                        key={label}
                        icon={
                          <Badge circle color="bookish.6">
                            {count}
                          </Badge>
                        }
                      >
                        <Text size="sm" c="dark.9">
                          {label}
                        </Text>
                      </List.Item>
                    ))}
                  </List>
                </Group>
              </Paper>
              <Paper p="xs" withBorder>
                <Group justify="space-between" c="gray.7">
                  <Text size="xs" fw={700} c="dimmed" className={classes.title}>
                    {t('TrackerStatsDrawer.favsSection.top10Tropes')}
                  </Text>
                  <IconBookmark size={22} stroke={1.5} />
                </Group>
                <Group>
                  <Group mt="xs">
                    <List listStyleType="none">
                      {statsData.sortedTropes.map(({ label, count }) => (
                        <List.Item
                          key={label}
                          icon={
                            <Badge circle color="bookish.6">
                              {count}
                            </Badge>
                          }
                        >
                          <Text size="sm" c="dark.9">
                            {label}
                          </Text>
                        </List.Item>
                      ))}
                    </List>
                  </Group>
                </Group>
              </Paper>
            </Stack>
          )}
        </ScrollArea>
      </Stack>
    </Drawer>
  );
}

export default TrackerStatsDrawer;
