import { catalogService } from '@/clients';
import { Loader, TagsInput, type TagsInputProps } from '@mantine/core';
import { useDebouncedCallback } from '@mantine/hooks';
import { useState } from 'react';

function AuthorSearchTagsInput({ value, onChange, ...props }: TagsInputProps) {
  const [data, setData] = useState<string[]>([]);
  const [searchValue, setSearchValue] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const fetchAuthors = useDebouncedCallback(async (value: string) => {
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
    <TagsInput
      {...props}
      value={value}
      onChange={onChange}
      searchValue={searchValue}
      onSearchChange={onSearchChange}
      acceptValueOnBlur
      data={data}
      rightSection={loading ? <Loader size={16} /> : undefined}
    />
  );
}

export default AuthorSearchTagsInput;