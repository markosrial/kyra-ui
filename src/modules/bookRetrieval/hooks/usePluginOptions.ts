import { PluginSources } from '@/modules/bookRetrieval/constants/PluginSource';
import useMemoEnumOptions from '@/modules/common/hooks/useMemoEnumOptions';
import type { SelectOption } from '@/modules/common/types/SelectOption';
import { useMemo } from 'react';

function usePluginOptions(): SelectOption[] {

  const plugins = useMemo(() =>
    Object.values(PluginSources), []);

  return useMemoEnumOptions(plugins, 'enums.retrievalPlugins');

}

export default usePluginOptions;
