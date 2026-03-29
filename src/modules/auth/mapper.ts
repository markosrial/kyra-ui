import type { KeycloakClaims } from '@/clients/keycloak/KeycloakClaims.ts';
import { buildServiceRole } from '@/clients/keycloak/RoleEnum.ts';
import type { AuthUser } from '@/modules/auth/store/useAuthUser.ts';
import { jwtDecode } from 'jwt-decode';
import type { User } from 'oidc-client-ts';


export function mapOidcUserToAuthUser(user: User): AuthUser {
  const claims = jwtDecode<KeycloakClaims>(user.access_token);

  const profile = user.profile;

  const name =
    claims.name ??
    profile.name ??
    '';

  const username =
    claims.preferred_username ??
    profile.preferred_username ??
    '';

  const email =
    claims.email ??
    profile.email;

  const emailVerified =
    claims.email_verified ??
    Boolean(profile.email_verified);

  const roles = Object.entries(claims.resource_access ?? {})
    .flatMap(([serviceKey, resource]) =>
      (resource.roles ?? []).map((role) => buildServiceRole(serviceKey, role)));

  return {
    username,
    name,
    email,
    emailVerified,
    roles,
  };
}