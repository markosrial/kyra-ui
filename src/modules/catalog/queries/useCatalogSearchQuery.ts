import { catalogService } from '@/clients';
import { SEARCH_CATALOG } from '@/modules/catalog/queries/QueryType.ts';
import useCatalogSearch from '@/modules/catalog/store/useCatalogSearch.ts';
import { parseDate } from '@/modules/common/utils/DateUtils.ts';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export function useCatalogSearchQuery() {
  const queryParams = useCatalogSearch();

  return useQuery({
    queryKey: [SEARCH_CATALOG, queryParams],

    queryFn: async () => {

      const { filters, pagination } = queryParams;
      const { keywords, authors, genres, tropes, fromDate, toDate } = filters;
      const { page, size } = pagination;

      const fromDateParsed = parseDate(fromDate);
      if (fromDateParsed) {
        fromDateParsed.setDate(1);
      }

      let toDateParsed = parseDate(toDate);
      if (toDateParsed) {
        // last day of the month
        toDateParsed = new Date(
          toDateParsed.getFullYear(),
          toDateParsed.getMonth() + 1,
          0
        );
      }

      const isFiltering =
        keywords.trim() !== '' ||
        authors.length > 0 ||
        genres.length > 0 ||
        tropes.length > 0 ||
        fromDate !== null ||
        toDate !== null;

      if (isFiltering) {
        return catalogService.searchBooks({
          keywords: keywords.trim(),
          authors,
          genres,
          tropes,
          fromDate: fromDateParsed,
          toDate: toDateParsed,
          pageRequest: { page, size },
        });
      }

      return catalogService.getLastPublishedBooks(page, size);
    },
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });
}