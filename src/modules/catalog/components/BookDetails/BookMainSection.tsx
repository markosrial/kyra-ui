import type { BookDto } from '@/clients/catalog/CatalogDtos';
import { UserRoles } from '@/clients/keycloak/RoleEnum';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';
import useUserHasRole from '@/modules/auth/hooks/useUserHasRole';
import AuthorList from '@/modules/catalog/components/AuthorList/AuthorList';
import classes from '@/modules/catalog/components/BookDetails/BookMainSection.module.scss';
import UpdateBookModal from '@/modules/catalog/components/UpdateBook/UpdateBookModal';
import DateFormat from '@/modules/common/components/Dates/DateFormat';
import { ActionIcon, Box, Button, Divider, Grid, Group, Image, Spoiler, Stack, Text } from '@mantine/core';
import { useClipboard, useDisclosure } from '@mantine/hooks';
import { IconCopy, IconEdit } from '@tabler/icons-react';
import TrackerStatusButton from '@/modules/tracking/components/TrackerActions/TrackerStatusButton';

type BookDetailsProps = {
  book: BookDto;
};

function BookMainSection({ book }: BookDetailsProps) {
  const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false);
  const manageCatalog = useUserHasRole(UserRoles.MANAGE_CATALOG);
  const manageMyTrackers = useUserHasRole(UserRoles.MANAGE_MY_TRACKERS);

  const clipboard = useClipboard({ timeout: 1000 });

  const { t } = useCatalogI18N();
  const { t: tc } = useCommonI18N();

  if (!book) {
    return null;
  }

  return (
    <Grid mt="xl" mb="xl" pl="xl" pr="xl">
      <Grid.Col span={{ xs: 12, sm: 4 }}>
        <Group justify="center" mb={{ base: 'xl', sm: 'sm' }}>
          <Image
            src={book.imageLink || ''}
            alt={book.title}
            fit="cover"
            mah="400"
            maw="250"
            radius="md"
            fallbackSrc="https://placehold.co/250x400?text=No+cover"
          />
        </Group>
      </Grid.Col>
      <Grid.Col span={{ xs: 12, sm: 8 }}>
        <Stack gap="xs">
          <Group justify="space-between">
            <Text c="wine.8" tt="uppercase" fz={{ base: '0.8rem' }} fw={500} lh={1.2}>
              {t('BookDetailsPage.mainSection.details')}
            </Text>
            <Group gap={0}>
              {manageMyTrackers && (
                <TrackerStatusButton c="wine.8" variant="transparent" bookId={book.id} bookTitle={book.title} />
              )}
              {manageCatalog && (
                <div>
                  <Button leftSection={<IconEdit size={20} />} c="wine.8" variant="transparent" onClick={openEdit}>
                    {tc('actions.edit')}
                  </Button>
                  <UpdateBookModal opened={editOpened} close={closeEdit} book={book} />
                </div>
              )}
            </Group>
          </Group>
          <Text className="ff-georgia" c="dark" fz={{ base: '1.6rem', sm: '2rem', md: '2.8rem' }} fw={400} lh={1.2}>
            {book.title}
          </Text>
          <AuthorList
            prefix={t('BookDetailsPage.mainSection.authorsPrefix')}
            authors={book.authors}
            maxAuthors={2}
            className="ff-georgia"
            c="bookish.9"
            fs="italic"
            fz={{ base: '1rem', sm: '1.1rem', md: '1.2rem' }}
            fw={400}
            lh={1.2}
          />
          <Box mt="sm">
            <Divider size="xs" className={classes.divider} />
            <Box
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto 1fr auto 1fr',
                alignItems: 'center',
              }}
            >
              {/* ISBN */}
              <Box p="sm">
                <Group justify="space-between" gap="xs">
                  <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                    ISBN-13
                  </Text>
                  <ActionIcon c="wine.9" variant="transparent">
                    <IconCopy size={16} onClick={() => clipboard.copy(book.isbn)} />
                  </ActionIcon>
                </Group>

                <Text fz="xl" ff="serif">
                  {book.isbn}
                </Text>
              </Box>

              <Divider size="xs" className={classes.divider} orientation="vertical" />

              {/* Published */}
              <Box p="sm">
                <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                  {t('props.book.published')}
                </Text>
                <Text fz="xl" tt="capitalize" ff="serif">
                  <DateFormat
                    date={book.published}
                    options={{
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    }}
                  />
                </Text>
              </Box>

              <Divider size="xs" className={classes.divider} orientation="vertical" />

              {/* Pages */}
              <Box p="sm">
                <Text size="xs" c="wine.9" fw={500} tt="uppercase">
                  {t('props.book.numPages')}
                </Text>
                <Text fz="xl" ff="serif">
                  {book.numPages || '-'}
                </Text>
              </Box>
            </Box>
            <Divider size="xs" className={classes.divider} />
          </Box>
          <Stack mt="md" gap="xs">
            <Text c="wine.8" tt="uppercase" fz={{ base: '0.8rem' }} fw={500} lh={1.2}>
              {t('BookDetailsPage.mainSection.synopsis')}
            </Text>
            <Spoiler
              maxHeight={75}
              showLabel={t('BookDetailsPage.mainSection.synopsisShow')}
              hideLabel={t('BookDetailsPage.mainSection.synopsisHide')}
            >
              <Text size="md">{book.synopsis}</Text>
            </Spoiler>
          </Stack>
        </Stack>
      </Grid.Col>
    </Grid>
  );
}

export default BookMainSection;
