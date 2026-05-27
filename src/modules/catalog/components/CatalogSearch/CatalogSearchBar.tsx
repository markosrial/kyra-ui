import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N.ts';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N.ts';
import { SEARCH_CATALOG } from '@/modules/catalog/queries/QueryType.ts';
import useCatalogFilters from '@/modules/catalog/store/useCatalogFilters.ts';
import useCatalogSearch from '@/modules/catalog/store/useCatalogSearch.ts';
import { Button, Flex, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useIsFetching } from '@tanstack/react-query';
import { type ChangeEvent, useCallback } from 'react';
import classes from './CatalogSearchBar.module.scss';

function CatalogSearchBar() {

  const catalogFilters = useCatalogFilters();
  const { applyFilters } = useCatalogSearch();
  const { keywords, setFilter } = catalogFilters;

  const isFetching = useIsFetching({ queryKey: [SEARCH_CATALOG] });

  const { t } = useCatalogI18N();
  const { t: tc } = useCommonI18N();

  const onChangeKeywords = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setFilter('keywords', event.target.value);
    },
    [setFilter],
  );

  const onSearch = () => {
    applyFilters(catalogFilters);
  };

  return (
    <Flex gap="md" mb="sm">
      <div className={classes.searchTextInput}>
        <TextInput
          placeholder={t('CatalogPage.searchBar.placeholder')}
          value={keywords}
          radius="xl"
          onChange={onChangeKeywords}
          disabled={isFetching > 0}
        />
      </div>
      <Button
        onClick={() => onSearch()}
        leftSection={<IconSearch size={16} />}
        loading={isFetching > 0}
      >
        {tc('actions.search')}
      </Button>
    </Flex>
  );
};

export default CatalogSearchBar;
