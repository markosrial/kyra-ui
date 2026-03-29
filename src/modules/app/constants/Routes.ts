import { UserRole } from '@/clients/keycloak/RoleEnum';

interface Route {
  key: string;
  path: string;
  roles: UserRole[];
};

const Routes = {
  main: {
    key: 'main',
    path: '/',
    roles: [],
  },
  aa: {
    key: 'Nav AA',
    path: '/nav/aa',
    roles: [],
  },
  bb: {
    key: 'Nav BB',
    path: '/nav/bb',
    roles: [],
  },
  xxxx: {
    key: 'xxxx',
    path: '/xxxxx',
    roles: [UserRole.READ_XXX],
  },
  yyyy: {
    key: 'yyyy',
    path: '/yyyy',
    roles: [UserRole.READ_YYY],
  },
} as const satisfies Record<string, Route>;

export const RoutesList: Route[] = Object.values(Routes);

export default Routes;