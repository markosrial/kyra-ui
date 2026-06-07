import { create } from 'zustand';

export interface DraftsSearchState {
  page: number;
  size: number;
}

interface Actions {
  setPage: (page: number) => void;
  setSize: (size: number) => void;
  resetPage: () => void;
}

const initialState: DraftsSearchState = {
  page: 0,
  size: 50,
};

const useDraftsSearch = create<DraftsSearchState & Actions>((set) => ({
  ...initialState,
  setPage: (page) => set({ page }),
  setSize: (size) =>
    set({
      size,
      page: 0,
    }),
  resetPage: () => set({ page: 0 }),
}));

export default useDraftsSearch;
