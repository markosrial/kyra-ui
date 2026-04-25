import { create } from 'zustand';

export interface CatalogSearchState {
  filters: {
    keywords: string,
    authors: string[],
    genres: string[],
    tropes: string[],
    fromDate: string | null,
    toDate: string | null,
  },
  pagination: { page: number, size: number },
  // Helper token to refetch when same filters but an 'applyFilters' action was triggered
  lastEpochTime: number,
}

interface Actions {
  applyFilters: (filters: CatalogSearchState['filters']) => void;
  setPage: (pagination: Partial<CatalogSearchState['pagination']>) => void;
  resetPage: () => void;
}

const initialState: CatalogSearchState = {
  filters: {
    keywords: '',
    authors: [],
    genres: [],
    tropes: [],
    fromDate: null,
    toDate: null,
  },
  pagination: { page: 0, size: 50 },
  lastEpochTime: 0,
};

const useCatalogSearch = create<CatalogSearchState & Actions>((set) => ({
  ...initialState,
  applyFilters: (filters) =>
    set((state) => ({
      filters,
      pagination: { ...state.pagination, page: 0 },
      lastEpochTime: Date.now(),
    })),
  setPage: (pagination) =>
    set((state) => ({
      pagination: { ...state.pagination, ...pagination },
    })),
  resetPage: () =>
    set((state) => ({
      pagination: { ...state.pagination, page: 0 },
    })),

}));

export default useCatalogSearch;