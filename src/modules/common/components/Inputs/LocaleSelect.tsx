import useLocaleOptions from '@/modules/common/hooks/useLocaleOptions.ts';
import { Select } from '@mantine/core';

function LocaleSelect({ ...props }) {

  const localeOptions = useLocaleOptions();

  return <Select {...props} data={localeOptions} />;
}

export default LocaleSelect;
