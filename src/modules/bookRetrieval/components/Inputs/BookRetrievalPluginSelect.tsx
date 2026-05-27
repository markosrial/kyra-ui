import usePluginOptions from '@/modules/bookRetrieval/hooks/usePluginOptions.ts';
import type { SelectProps } from '@mantine/core';
import { Select } from '@mantine/core';

const BookRetrievalPluginSelect = (props: SelectProps) => {

  const pluginOptions = usePluginOptions();

  return <Select {...props} data={pluginOptions} />;

};

export default BookRetrievalPluginSelect;