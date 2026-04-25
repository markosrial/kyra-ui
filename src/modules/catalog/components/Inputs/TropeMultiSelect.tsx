import useTropesOptions from '@/modules/catalog/hooks/useTropesOptions.ts';
import { MultiSelect, type MultiSelectProps } from '@mantine/core';

function TropeMultiSelect(props: MultiSelectProps) {

  const tropeOptions = useTropesOptions();

  return <MultiSelect {...props} data={tropeOptions} />;

};

export default TropeMultiSelect;
