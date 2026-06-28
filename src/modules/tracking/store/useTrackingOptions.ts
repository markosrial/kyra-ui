import type { TrackingOptionsDto } from '@/clients/catalog/TrackingDtos';
import { create } from 'zustand';

interface State extends TrackingOptionsDto {
  loaded: boolean;
}

interface Actions {
  loadTrackingOptions: (data: TrackingOptionsDto) => void;
}

const initialState: State = {
  loaded: false,
  formats: [],
  reactions: [],
  statuses: [],
};

const useTrackingOptions = create<State & Actions>((set) => ({
  ...initialState,
  loadTrackingOptions: (data: TrackingOptionsDto): void =>
    set(() => ({
      formats: data.formats,
      reactions: data.reactions,
      statuses: data.statuses,
      loaded: true,
    })),
}));

export default useTrackingOptions;