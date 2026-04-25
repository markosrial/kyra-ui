import { catalogService } from '@/clients';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N.ts';
import { Loader, MultiSelect, type MultiSelectProps } from '@mantine/core';
import { useDebouncedCallback } from '@mantine/hooks';
import { useState } from 'react';

function AuthorSearchMultiSelect({ value, onChange, ...props }: MultiSelectProps) {
  const [data, setData] = useState<string[]>([]);
  const [searchValue, setSearchValue] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const { t } = useCatalogI18N();

  const fetchAuthors = useDebouncedCallback(async (value) => {
    if (value.trim().length === 0) {
      setData([]);
      setLoading(false);
      return;
    }
    // Fetch authors from API
    setLoading(true);
    try {
      const authors = await catalogService.getAuthorsAutocomplete(value.trim());
      setData(authors);
    } finally {
      setLoading(false);
    }
  }, 400);

  const onSearchChange = (value: string) => {
    if (value.trim().length !== 0) {
      setLoading(true);
    }
    setSearchValue(value);
    fetchAuthors(value);
  };

  return (
    <MultiSelect
      {...props}
      value={value}
      onChange={onChange}
      searchable
      searchValue={searchValue}
      onSearchChange={onSearchChange}
      data={data}
      hidePickedOptions
      rightSection={loading ? <Loader size={16} /> : undefined}
      nothingFoundMessage={
        searchValue.trim() !== '' &&
        !loading &&
        t('Inputs.AuthorSearch.nothingFoundText', { text: searchValue.trim() })
      }
    />
  );
};

export default AuthorSearchMultiSelect;
