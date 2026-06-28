import { Service } from '@/clients/keycloak/ServiceEnum';

const delimiter = '##';

export const buildServiceRole = (serviceKey: string, role: string) => `${serviceKey}${delimiter}${role}`;

const buildKyraCatalogRole = (role: string) => buildServiceRole(Service.KYRA_CATALOG, role);
// const buildKyraYYYRole = (role: string) => buildServiceRole(Service.KYRA_YYY, role);

export const UserRoles = {
  READ_CATALOG: buildKyraCatalogRole('read_catalog'),
  MANAGE_CATALOG: buildKyraCatalogRole('manage_catalog'),
  READ_RETRIEVAL_TASKS: buildKyraCatalogRole('read_retrieval_tasks'),
  EXECUTE_RETRIEVAL_TASKS: buildKyraCatalogRole('execute_retrieval_tasks'),
  MANAGE_RETRIEVAL_TASKS: buildKyraCatalogRole('manage_retrieval_tasks'),
  QUERY_EXTERNAL_SOURCE_BOOKS: buildKyraCatalogRole('query_external_source_books'),
  READ_BOOK_DRAFTS: buildKyraCatalogRole('read_book_drafts'),
  MANAGE_BOOK_DRAFTS: buildKyraCatalogRole('manage_book_drafts'),
  MANAGE_MY_TRACKERS: buildKyraCatalogRole('manage_my_trackers'),
  //  READ_YYY: buildKyraYYYRole('read_yyy'),
  //  MANAGE_YYY: buildKyraYYYRole('manage_yyy'),
} as const;

export type UserRole = (typeof UserRoles)[keyof typeof UserRoles];