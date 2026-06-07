import { initReauthenticationCallback } from '@/clients/common/appFetch';
import {
  removeServiceToken,
  setServiceToken,
} from '@/clients/common/clientToken';
import { useAuthI18N } from '@/i18n/hooks/useAuthI18N';
import SigningFeedback from '@/modules/auth/components/AuthFeedback/SigningFeedback';
import { AuthAction } from '@/modules/auth/constants/AuthActionEnum';
import { mapOidcUserToAuthUser } from '@/modules/auth/mapper';
import useAuthUser, { type AuthUser } from '@/modules/auth/store/useAuthUser';
import { Button } from '@mantine/core';
import * as React from 'react';
import { useEffect } from 'react';
import { useAuth } from 'react-oidc-context';

interface AuthWrapperProps {
  children: React.ReactNode;
}

function AuthWrapper({ children }: AuthWrapperProps) {
  const auth = useAuth();
  const setAuthUser = useAuthUser((s) => s.setUser);
  const clearAuthUser = useAuthUser((s) => s.clear);

  const { t } = useAuthI18N();

  // Update and manage the auth user when the auth state changes
  useEffect(() => {
    if (auth.isAuthenticated && auth.user) {
      const user: AuthUser = mapOidcUserToAuthUser(auth.user);
      setServiceToken(auth.user.access_token);
      initReauthenticationCallback(() => auth.signoutSilent());
      setAuthUser(user);
    } else {
      removeServiceToken();
      clearAuthUser();
    }
  }, [auth.isAuthenticated, auth.user, setAuthUser, clearAuthUser]);

  // Retry from silent error
  useEffect(() => {
    const isSilentError =
      auth.error?.source === AuthAction.SIGNIN_SILENT ||
      auth.error?.source === AuthAction.RENEW_SILENT;

    if (!isSilentError) return;

    const retry = async () => {
      try {
        const user = await auth.signinSilent();
        if (!user) {
          await auth.signoutSilent();
        }
      } catch {
        removeServiceToken();
        clearAuthUser();
        await auth.signoutSilent();
      }
    };

    void retry();
  }, [auth.error, auth, clearAuthUser]);

  if (auth.activeNavigator === AuthAction.SIGNIN_SILENT) {
    return (
      <SigningFeedback
        title={t('AuthWrapper.SigninSilent.title')}
        message={t('AuthWrapper.SigninSilent.message')}
      />
    );
  }

  if (auth.activeNavigator === AuthAction.SIGNOUT_REDIRECT) {
    return (
      <SigningFeedback
        title={t('AuthWrapper.SigninRedirect.title')}
        message={t('AuthWrapper.SigninRedirect.message')}
      />
    );
  }

  if (auth.isLoading) {
    return (
      <SigningFeedback
        title={t('AuthWrapper.LoadingAuthentication.title')}
        message={t('AuthWrapper.LoadingAuthentication.message')}
      />
    );
  }

  if (auth.error) {
    return (
      <SigningFeedback
        imageKind="Auth"
        title={t('AuthWrapper.AuthenticationError.title')}
        message={t('AuthWrapper.AuthenticationError.message', {
          errorMessage: auth.error?.message,
        })}
        action={
          <>
            <Button onClick={() => void auth.signinPopup()}>
              {t('AuthWrapper.AuthenticationError.button')}
            </Button>
          </>
        }
      />
    );
  }

  if (!auth.isAuthenticated) {
    return (
      <SigningFeedback
        imageKind="Auth"
        title={t('AuthWrapper.AuthenticationRequired.title')}
        message={t('AuthWrapper.AuthenticationRequired.message')}
        action={
          <>
            <Button onClick={() => void auth.signinPopup()}>
              {t('AuthWrapper.AuthenticationRequired.button')}
            </Button>
          </>
        }
      />
    );
  }

  return <>{children}</>;
}

export default AuthWrapper;
