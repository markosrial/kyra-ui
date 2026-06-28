import { create } from 'zustand';

interface State {
  keywords: string;
  authors: string[];
  genres: string[];
  tropes: string[];
  fromDate: string | null;
  toDate: string | null;
}

interface Actions {
  setFilter: <K extends keyof State>(key: K, value: State[K]) => void;
  cleanFilters: () => void;
}

const initialState: State = {
  keywords: '',
  authors: [],
  genres: [],
  tropes: [],
  fromDate: null,
  toDate: null,
};

const useCatalogFilters = create<State & Actions>((set) => ({
  ...initialState,
  setFilter: (key, value) =>
    set((state) => ({
      ...state,
      [key]: value,
    })),
  cleanFilters: () =>
    set((state) => ({
      ...initialState,
      keywords: state.keywords,
    })),
}));

export default useCatalogFilters;