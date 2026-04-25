import { useCatalogSearchQuery } from '@/modules/catalog/queries/useCatalogSearchQuery.ts';
import useCatalogSearch from '@/modules/catalog/store/useCatalogSearch.ts';
import { Group, Pagination } from '@mantine/core';

const CatalogPagination = () => {

  const catalogSearch = useCatalogSearch();
  const { isLoading, data } = useCatalogSearchQuery();

  const { page } = catalogSearch.pagination;

  const onChangePage = (page: number) => {
    catalogSearch.setPage({ page: page - 1})
  };

  if (!data) {
    return null;
  }

  return (
    <Group justify="center" mt="md">
      <Pagination
        onChange={onChangePage}
        value={page + 1}
        total={data.totalPages}
        disabled={isLoading}
      />
    </Group>
  );
};

export default CatalogPagination;
