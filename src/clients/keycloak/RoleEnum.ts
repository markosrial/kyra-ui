import { Service } from '@/clients/keycloak/ServiceEnum.ts';

const delimiter = '##';

export const buildServiceRole = (serviceKey: string, role: string) => `${serviceKey}${delimiter}${role}`;

const buildKyraXXXRole = (role: string) => buildServiceRole(Service.KYRA_XXX, role);
const buildKyraYYYRole = (role: string) => buildServiceRole(Service.KYRA_YYY, role);

export const UserRole = {
  READ_XXX: buildKyraXXXRole('read_xxx'),
  MANAGE_XXX: buildKyraXXXRole('manage_xxx'),

  READ_YYY: buildKyraYYYRole('read_yyy'),
  MANAGE_YYY: buildKyraYYYRole('manage_yyy'),
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];