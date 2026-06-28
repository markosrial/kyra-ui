import { type UserRole, UserRoles } from '@/clients/keycloak/RoleEnum';

interface Route {
  key: string;
  path: string;
  roles: UserRole[];
}

const Routes = {
  catalog: {
    key: 'catalog',
    path: '/catalog/books',
    roles: [UserRoles.READ_CATALOG],
  },
  diary: {
    key: 'trackersDiary',
    path: '/tracking/my-diary',
    roles: [UserRoles.MANAGE_MY_TRACKERS],
  },
  bookRetrieval: {
    key: 'bookRetrieval',
    path: '/book-retrieval',
    roles: [UserRoles.READ_RETRIEVAL_TASKS],
  },
  bookDrafts: {
    key: 'bookDrafts',
    path: '/book-drafts',
    roles: [UserRoles.READ_BOOK_DRAFTS],
  },
} as const satisfies Record<string, Route>;

export const RoutesList: Route[] = Object.values(Routes);

export default Routes;