import type { CatalogOptionsDto } from '@/clients/catalog/CatalogDtos';
import { create } from 'zustand';

interface State extends CatalogOptionsDto {
  loaded: boolean;
}

interface Actions {
  loadCatalogOptions: (data: CatalogOptionsDto) => void;
}

const initialState: State = {
  loaded: false,
  genres: [],
  tropes: [],
};

const useCatalogOptions = create<State & Actions>((set) => ({
  ...initialState,
  loadCatalogOptions: (data: CatalogOptionsDto): void =>
    set(() => ({
      genres: data.genres,
      tropes: data.tropes,
      loaded: true,
    })),
}));

export default useCatalogOptions;