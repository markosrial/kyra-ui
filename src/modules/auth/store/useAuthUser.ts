import { create } from 'zustand';

export interface AuthUser {
  name: string;
  username: string;
  email?: string;
  emailVerified: boolean;
  roles: string[];
}

interface State {
  authUser: AuthUser | null;
}

interface Actions {
  setUser: (authUser: AuthUser | null) => void;
  clear: () => void;
}

const initialState: State = {
  authUser: null,
};

const useAuthUser = create<State & Actions>((set) => ({
  authUser: initialState.authUser,
  setUser: (authUser) => set(() => ({ authUser })),
  clear: () => set(() => initialState),
}));

export default useAuthUser;