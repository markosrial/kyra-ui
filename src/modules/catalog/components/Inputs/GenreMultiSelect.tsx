import useGenresOptions from '@/modules/catalog/hooks/useGenresOptions';
import { MultiSelect, type MultiSelectProps } from '@mantine/core';

function GenreMultiSelect(props: MultiSelectProps){

  const genreOptions = useGenresOptions();

  return <MultiSelect {...props} data={genreOptions} />;

};

export default GenreMultiSelect;