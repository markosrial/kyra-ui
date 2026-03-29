import useAuthUser from '@/modules/auth/store/useAuthUser.ts';
import { useMemo } from 'react';

function useUserHasRole(role : string = "") {

  const user = useAuthUser((state) => state.authUser);

  return useMemo(() => {
    return user?.roles?.indexOf(role) !== -1 || false;
  }, [user, role]);

}

export default useUserHasRole;