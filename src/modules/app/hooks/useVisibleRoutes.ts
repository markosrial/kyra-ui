import { RoutesList } from '@/modules/app/constants/Routes.ts';
import useAuthUser from '@/modules/auth/store/useAuthUser.ts';
import { useMemo } from 'react';

function useVisibleRoutes() {

  const user = useAuthUser((state) => state.authUser);

  return useMemo(() => {
    const userRoles = user?.roles || [];

    return RoutesList.filter((route) => route.roles.length === 0
      || route.roles.some((role: string) => userRoles.includes(role)));
  }, [user]);

}

export default useVisibleRoutes;