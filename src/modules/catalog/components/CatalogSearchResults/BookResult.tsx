import type { BookDto, BookHitDto } from '@/clients/catalog/CatalogDtos.ts';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N.ts';
import AuthorBadgeList from '@/modules/catalog/components/AuthorBadgeList/AuthorBadgeList.tsx';
import DateFormat from '@/modules/common/components/Dates/DateFormat.tsx';
import HighlightText from '@/modules/common/components/Feedback/HighlightText';
import { Box, Flex, Group, Image, Paper, Stack, Text } from '@mantine/core';
import { useNavigate } from 'react-router';
import classes from './BookResult.module.scss';

type BookResultProps = {
  book: BookHitDto | BookDto
}

const BookResult = ({ book }: BookResultProps) => {

  const navigate = useNavigate();

  const { t } = useCatalogI18N();

  if (!book) {
    return null;
  }

  return (
    <Paper className={classes.root} withBorder radius="md"
           onClick={() => navigate(`/catalog/books/${book.id}`)}
    >
      <Flex className={classes.content} p="sm">
        <Image
          src={book.imageLink || 'https://placehold.co/100x160?text=No+cover'}
          w={100}
          h="100%"
          fit="cover"
          alt={book.title}
          radius="sm"
          fallbackSrc="https://placehold.co/100x160?text=Cover+error"
        />

        <Box className={classes.detail}>
          <Stack p="sm" gap="xs" justify="space-between" className={classes.detailStack}>
            <Stack gap="xs">
              <Text className="ff-georgia" size="xl" fw={400} lineClamp={2}>
                <HighlightText
                  highlightTxt={'highlights' in book ? book.highlights?.title : undefined}
                  text={book.title}
                />
              </Text>
              <AuthorBadgeList authors={book.authors}
                               maxAuthors={1}
                               variant="default"
                               c="wine.9"
                               size="md" />
            </Stack>
            <Group gap={6}>
              <Text size="sm">
                {t('props.book.published') + ": "}
              </Text>
              <Text size="sm" tt="capitalize">
                <DateFormat date={book.published} options={{
                  month: 'short',
                  year: 'numeric',
                }}/>
              </Text>
            </Group>

          </Stack>
        </Box>
      </Flex>
    </Paper>
  );
};

export default BookResult;