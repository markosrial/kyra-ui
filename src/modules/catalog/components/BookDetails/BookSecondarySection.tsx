import type { BookDto } from '@/clients/catalog/CatalogDtos';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { Badge, Card, Grid, Group, Stack, Text } from '@mantine/core';

type BookExtraDetailsProps = {
  book: BookDto;
};

function BookSecondarySection({ book }: BookExtraDetailsProps) {
  const { t } = useCatalogI18N();
  const tEnum = useEnumIntl();

  if (!book) {
    return null;
  }

  return (
    <Stack mt="xl" mb="xl">
      <Text size="xl" c="wine.9" tt="uppercase" pl="xl" pr="xl">
        {t('BookDetailsPage.secondarySection.title')}
      </Text>
      <Grid pl="xl" pr="xl">
        <Grid.Col span={{ xs: 12, sm: 6 }}>
          <Card radius="sm" bg="bookish.6" withBorder>
            <Text size="sm" c="white" tt="uppercase" fw={600}>
              {t('props.book.genres')}
            </Text>
            <Group m="xs" gap="xs">
              {book.genres.map((genre: string, index: number) => (
                <Badge key={index} size="lg" variant="default">
                  {tEnum('enums.genres', genre)}
                </Badge>
              ))}
            </Group>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ xs: 12, sm: 6 }}>
          <Card radius="sm" bg="bookish.6" withBorder>
            <Text size="sm" c="white" tt="uppercase" fw={600}>
              {t('props.book.tropesLong')}
            </Text>
            <Group m="xs" gap="xs">
              {book.tropes.map((trope: string, index: number) => (
                <Badge key={index} tt="none" size="lg" variant="default">
                  {tEnum('enums.tropes', trope)}
                </Badge>
              ))}
            </Group>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}

export default BookSecondarySection;
