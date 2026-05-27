import { PluginSources } from '@/modules/bookRetrieval/constants/PluginSource.ts';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions.ts';
import type { SelectOption } from '@/modules/common/types/SelectOption.ts';
import { useMemo } from 'react';

function usePluginOptions(): SelectOption[] {

  const plugins = useMemo(() =>
    Object.values(PluginSources), []);

  return useMemoEnumOptions(plugins, 'enums.retrievalPlugins');

}

export default usePluginOptions;
