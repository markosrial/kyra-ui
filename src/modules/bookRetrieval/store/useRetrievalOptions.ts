import type { RetrievalOptionsDto } from '@/clients/catalog/BookRetrievalDtos';
import { create } from 'zustand';

interface State extends RetrievalOptionsDto {
  loaded: boolean;
}

interface Actions {
  loadRetrievalOptions: (data: RetrievalOptionsDto) => void;
}

const initialState: State = {
  loaded: false,
  pluginSources: [],
  hardcoverQueryTypes: [],
};

const useRetrievalOptions = create<State & Actions>((set) => ({
  ...initialState,
  loadRetrievalOptions: (data: RetrievalOptionsDto): void =>
    set(() => ({
      pluginSources: data.pluginSources,
      hardcoverQueryTypes: data.hardcoverQueryTypes,
      loaded: true,
    })),
}));

export default useRetrievalOptions;