import { ActionIcon, Badge, Box, Button, Card, Divider, Group, Image, SimpleGrid, Stack, Text } from '@mantine/core';
import { IconBookUpload, IconCopy } from '@tabler/icons-react';
import AuthorBadgeList from '@/modules/catalog/components/AuthorBadgeList/AuthorBadgeList';
import DateFormat from '@/modules/common/components/Dates/DateFormat';
import type { BookDetailsDto } from '@/clients/catalog/BookRetrievalDtos';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N';
import { useClipboard } from '@mantine/hooks';

import classes from './BookCard.module.scss';

type BookCardProps = {
  book: BookDetailsDto;
  source: string;
  onLoad: (book: BookDetailsDto) => void;
};

const BookCard = ({ book, source, onLoad }: BookCardProps) => {
  const clipboard = useClipboard({ timeout: 1000 });

  const { t } = useRetrievalI18N();
  const { t: tCat } = useCatalogI18N();
  const { t: tCom } = useCommonI18N();

  return (
    <Card shadow="sm" padding="md" radius="md" h="100%" withBorder bg="bookish.1">
      <Card.Section>
        <Group classNames={classes} justify="flex-end">
          <Badge color="brown" radius="xs">
            {t('props.source')}: {source}
          </Badge>
        </Group>
        <Image
          src={book.imageLink || 'https://placehold.co/200x300?text=No+cover'}
          height={300}
          alt={book.title}
          fallbackSrc="https://placehold.co/200x300?text=Cover+error"
        />
      </Card.Section>
      <Stack h="100%" mt="md" mb="xs" justify="space-between">
        <Stack>
          <Text className="ff-georgia" lineClamp={3} fz={{ base: '1.4rem' }} fw={400} lh={1.2}>
            {book.title}
          </Text>
          <Group gap="xs">
            <AuthorBadgeList authors={book.authors} maxAuthors={1} variant="default" c="wine.9" size="md" />
          </Group>
          <Box mt="sm">
            <Divider size="xs" className={classes.divider} />
            <Stack pt="md" pb="md">
              {/* ISBN */}
              <Box pl="sm" pr="sm">
                <Group justify="space-between" gap="xs">
                  <Text size="xs" c="wine.9" fw={500}>
                    {tCat('props.book.isbn13')}
                  </Text>
                  {book.isbn && (
                    <ActionIcon c="wine.9" variant="transparent">
                      <IconCopy size={16} onClick={() => clipboard.copy(book.isbn)} />
                    </ActionIcon>
                  )}
                </Group>

                <Text fz="md" ff="serif">
                  {book.isbn || '-'}
                </Text>
              </Box>

              <SimpleGrid pl="sm" pr="sm" cols={2}>
                {/* Published */}
                <Box>
                  <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                    {tCat('props.book.published.long')}
                  </Text>
                  <Text fz="md" tt="capitalize" ff="serif">
                    <DateFormat
                      date={book.published}
                      options={{
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      }}
                      fallback="-"
                    />
                  </Text>
                </Box>
                {/* Pages */}
                <Box>
                  <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                    {tCat('props.book.numPages')}
                  </Text>
                  <Text fz="md" ff="serif">
                    {book.numPages || '-'}
                  </Text>
                </Box>
              </SimpleGrid>
            </Stack>
            <Divider size="xs" className={classes.divider} />
          </Box>
        </Stack>
        <Group gap="xs" justify="flex-end">
          <Button leftSection={<IconBookUpload />} onClick={() => onLoad(book)}>
            {tCom('actions.load')}
          </Button>
        </Group>
      </Stack>
    </Card>
  );
};

export default BookCard;
