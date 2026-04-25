import useGenresOptions from '@/modules/catalog/hooks/useGenresOptions.ts';
import { MultiSelect, type MultiSelectProps } from '@mantine/core';

function GenreMultiSelect(props: MultiSelectProps){

  const genreOptions = useGenresOptions();

  return <MultiSelect {...props} data={genreOptions} />;

};

export default GenreMultiSelect;