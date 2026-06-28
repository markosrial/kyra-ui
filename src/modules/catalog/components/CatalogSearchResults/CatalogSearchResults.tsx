import search from '@/assets/images/bookshop-pana.svg';
import empty from '@/assets/images/empty-brot.svg';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N';
import BookResult from '@/modules/catalog/components/CatalogSearchResults/BookResult';
import CatalogPagination from '@/modules/catalog/components/CatalogSearchResults/CatalogPagination.js';
import { useCatalogSearchQuery } from '@/modules/catalog/queries/useCatalogSearchQuery';
import NoDataFeedback from '@/modules/common/components/Feedback/NoDataFeedback';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
import { Container, Grid, Image, ScrollArea } from '@mantine/core';

const CatalogSearchResults = () => {
  const { data } = useCatalogSearchQuery();
  const { t } = useCatalogI18N();

  if (!data) {
    return (
      <NoDataFeedback mainText={t('CatalogPage.noFetchFeedbackText')} showIcon={false}>
        <Image mah="400" src={search} alt="Search data" />
      </NoDataFeedback>
    );
  }

  if (data.items.length === 0) {
    return (
      <NoDataFeedback>
        <Image mah="400" src={empty} alt="No data" />
      </NoDataFeedback>
    );
  }

  return (
    <BaseLayout>
      <BaseLayout.Main>
        <ScrollArea className="h-100">
          <Container>
            <div>
              <Grid gutter={{ base: 'lg', md: 'xl' }} align="stretch">
                {data.items.map((item) => (
                  <Grid.Col key={item.id} span={{ base: 12, sm: 6 }}>
                    <BookResult book={item} />
                  </Grid.Col>
                ))}
              </Grid>
            </div>
          </Container>
        </ScrollArea>
      </BaseLayout.Main>
      <BaseLayout.Footer>
        <Container>
          <CatalogPagination />
        </Container>
      </BaseLayout.Footer>
    </BaseLayout>
  );
};

export default CatalogSearchResults;
