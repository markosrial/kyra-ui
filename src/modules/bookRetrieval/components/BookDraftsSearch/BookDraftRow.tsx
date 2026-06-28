import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Checkbox,
  Group,
  Image,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Tooltip,
} from '@mantine/core';
import AuthorBadgeList from '@/modules/catalog/components/AuthorBadgeList/AuthorBadgeList';
import { IconChevronDown, IconChevronUp, IconCopy } from '@tabler/icons-react';
import DateFormat from '@/modules/common/components/Dates/DateFormat';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N';
import { useClipboard } from '@mantine/hooks';
import type { BookDraftDto } from '@/clients/catalog/BookRetrievalDtos';

type BookDraftRowProps = {
  draft: BookDraftDto;
  selected: boolean;
  expanded: boolean;
  onToggleCheck: () => void;
  onToggleExpand: () => void;
};

const BookDraftRow = ({ draft, selected, expanded, onToggleCheck, onToggleExpand }: BookDraftRowProps) => {
  const clipboard = useClipboard({ timeout: 1000 });
  const { t } = useRetrievalI18N();
  const { t: tc } = useCatalogI18N();

  return (
    <>
      <Table.Tr>
        <Table.Td>
          <Checkbox color="wine.9" checked={selected} onChange={onToggleCheck} />
        </Table.Td>
        <Table.Td>
          <Tooltip
            label={
              <Image
                src={draft.book?.imageLink || ''}
                w="20dvw"
                h="40dvh"
                fallbackSrc="https://placehold.co/250x400?text=No+cover"
              />
            }
          >
            <Image
              src={draft.book?.imageLink || ''}
              w="40"
              h="auto"
              fit="scale-down"
              fallbackSrc="https://placehold.co/250x400?text=No+cover"
            />
          </Tooltip>
        </Table.Td>

        <Table.Td>
          <Stack gap="xs">
            <Text className="ff-georgia" size="lg" fw={400} lineClamp={2}>
              {draft.book.title}
            </Text>
            <AuthorBadgeList variant="default" c="wine.9" size="md" authors={draft.book.authors} maxAuthors={3} />
          </Stack>
        </Table.Td>
        <Table.Td>{draft.book.isbn}</Table.Td>
        <Table.Td>
          <Button variant="transparent" c="wine.7" size="xs" onClick={onToggleExpand}>
            {expanded ? (
              <Tooltip label={t('BookDraftsPage.table.actions.collapse')}>
                <IconChevronUp />
              </Tooltip>
            ) : (
              <Tooltip label={t('BookDraftsPage.table.actions.expand')}>
                <IconChevronDown />
              </Tooltip>
            )}
          </Button>
        </Table.Td>
      </Table.Tr>
      {expanded && (
        <Table.Tr bg="bookish.2">
          <Table.Td pt="md" pb="md" colSpan={5}>
            <Stack gap="md">
              {/* Metadata */}
              <SimpleGrid cols={3} spacing="lg">
                <Box>
                  <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                    {t('props.source')}
                  </Text>
                  <Badge variant="filled" bg="wine.8" radius="sm">
                    {draft.source}
                  </Badge>
                </Box>

                <Box>
                  <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                    {tc('props.book.published.long')}
                  </Text>
                  <Text size="sm" tt="capitalize">
                    <DateFormat
                      date={draft.book.published}
                      options={{
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }}
                      fallback="-"
                    />
                  </Text>
                </Box>

                <Box>
                  <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                    {tc('props.book.numPages')}
                  </Text>
                  <Text size="sm">{draft.book.numPages || '-'}</Text>
                </Box>
              </SimpleGrid>

              {/* Synopsis */}
              <Box>
                <Text size="xs" c="wine.9" fw={500} tt="uppercase" mb={4}>
                  {tc('props.book.synopsis')}
                </Text>

                <Text size="sm">
                  {draft.book.synopsis || <Text fs="oblique">{t('BookDraftsPage.table.synopsisPlaceholder')}</Text>}
                </Text>
              </Box>

              {/* Technical info */}
              <Group justify="space-between">
                <Box>
                  <Group justify="space-between" gap="xs">
                    <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                      {t('props.taskId')}
                    </Text>

                    <ActionIcon c="wine.9" variant="transparent">
                      <IconCopy size={16} onClick={() => clipboard.copy(draft.retrievalTask)} />
                    </ActionIcon>
                  </Group>

                  <Text size="xs" ff="monospace">
                    {draft.retrievalTask}
                  </Text>
                </Box>
                <Box></Box>

                <Box ta="right">
                  <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                    {t('props.timestamp')}
                  </Text>
                  <Text size="xs" ff="monospace">
                    <DateFormat
                      date={draft.timestamp}
                      options={{
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                        hour12: false,
                      }}
                    />
                  </Text>
                </Box>
              </Group>
            </Stack>
          </Table.Td>
        </Table.Tr>
      )}
    </>
  );
};

export default BookDraftRow;
