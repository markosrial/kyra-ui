import noData from '@/assets/images/no-data-cuate.svg';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N.ts';
import BookMainSection from '@/modules/catalog/components/BookDetails/BookMainSection.tsx';
import BookSecondarySection from '@/modules/catalog/components/BookDetails/BookSecondarySection.tsx';
import useLoadCatalogOptionsEffect from '@/modules/catalog/hooks/useLoadCatalogOptionsEffect';
import { useBookDetailsQuery } from '@/modules/catalog/queries/useBookDetailsQuery';
import BackButton from '@/modules/common/components/Buttons/BackButton';
import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout.tsx';
import {
  Anchor,
  Box,
  Breadcrumbs,
  Container,
  Flex,
  Image,
  LoadingOverlay,
  ScrollArea,
  Text,
} from '@mantine/core';
import { useNavigate, useParams } from 'react-router';

function BookDetailsPage() {
  useLoadCatalogOptionsEffect();

  const { bookId } = useParams();
  const { data: book, isLoading, error, refetch } = useBookDetailsQuery(bookId || '');

  const navigate = useNavigate();
  const { t } = useCatalogI18N();

  if (isLoading) {
    return <LoadingOverlay visible={true} />;
  }

  if (error) {
    return (
      <ErrorFeedback mainText={t('BookDetailsPage.errorText')} retryFn={refetch}>
        <Image mah="400" src={noData} alt="Book not found" />
      </ErrorFeedback>
    );
  }

  if (!book) {
    return null;
  }

  return (
    <BaseLayout>
      <BaseLayout.Header>
        <Box pt="md">
          <Container>
            <Flex className="pb-sm" justify="space-between">
              <Breadcrumbs>
                <Anchor c="bookish.9" onClick={() => navigate('/')}>
                  {t('BookDetailsPage.breadcrumbs.catalog')}
                </Anchor>
                <Anchor c="bookish.9" onClick={() => navigate('/catalog/books')}>
                  {t('BookDetailsPage.breadcrumbs.books')}
                </Anchor>
                <Anchor c="bookish.9"  onClick={() => navigate(`/catalog/books/${book.id}`)}>
                  <Text truncate="end">
                    {book.title}
                  </Text>
                </Anchor>
              </Breadcrumbs>
              <BackButton variant="transparent" c="wine.9" />
            </Flex>
          </Container>
        </Box>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <ScrollArea className="h-100">
          <Container pt="xl" pb="xl">
            <BookMainSection book={book} />
          </Container>
          <Box bg="bookish.3" p="0">
            <Container pt="xl" pb="xl">
              <BookSecondarySection book={book} />
            </Container>
          </Box>
          {/*<Box bg="bookish.2" p="0">
            <Container pt="xl" pb="xl">
              <Stack mt="xl" mb="xl">
                <Text size="xl" c="wine.8" tt="uppercase" pl="xl" pr="xl">
                  Review
                </Text>
                <Grid pl="xl" pr="xl" >
                  <Grid.Col span={{ xs: 12, sm: 6 }}>
                    Sample Content 1
                  </Grid.Col>
                  <Grid.Col span={{ xs: 12, sm: 6 }}>
                    Sample Content 2
                  </Grid.Col>
                </Grid>
              </Stack>
            </Container>
          </Box>*/}
        </ScrollArea>
      </BaseLayout.Main>
    </BaseLayout>
  );
}

export default BookDetailsPage;
