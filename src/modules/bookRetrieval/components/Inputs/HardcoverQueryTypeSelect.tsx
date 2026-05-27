import useHardcoverQueryTypeOptions
  from '@/modules/bookRetrieval/hooks/useHardcoverQueryTypeOptions.ts';
import { Select, type SelectProps } from '@mantine/core';

const HardcoverQueryTypeSelect = (props: SelectProps) => {

  const queryTypeOptions = useHardcoverQueryTypeOptions();

  return <Select {...props} data={queryTypeOptions} />;

};

export default HardcoverQueryTypeSelect;