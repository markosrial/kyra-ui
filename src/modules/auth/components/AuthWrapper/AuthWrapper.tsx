import { initReauthenticationCallback } from '@/clients/common/AppFetch.ts';
import { removeServiceToken, setServiceToken } from '@/clients/common/ClientToken.ts';
import { useAuthI18N } from '@/i18n/hooks/useAuthI18N.ts';
import SigningFeedback from '@/modules/auth/components/AuthFeedback/SigningFeedback.tsx';
import { AuthAction } from '@/modules/auth/constants/AuthActionEnum.ts';
import { mapOidcUserToAuthUser } from '@/modules/auth/mapper.ts';
import useAuthUser, { type AuthUser } from '@/modules/auth/store/useAuthUser.ts';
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
      initReauthenticationCallback(() =>  auth.signoutSilent())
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
        await auth.signinSilent();
      } catch {
        removeServiceToken();
        clearAuthUser();
      }
    };

    void retry();
  }, [auth.error, auth, clearAuthUser]);

  if (auth.activeNavigator === AuthAction.SIGNIN_SILENT) {
    return <SigningFeedback title={t('AuthWrapper.SigninSilent.title')}
                            message={t('AuthWrapper.SigninSilent.message')} />;
  }

  if (auth.activeNavigator === AuthAction.SIGNOUT_REDIRECT) {
    return <SigningFeedback title={t('AuthWrapper.SigninRedirect.title')}
                            message={t('AuthWrapper.SigninRedirect.message')} />;
  }

  if (auth.isLoading) {
    return <SigningFeedback title={t('AuthWrapper.LoadingAuthentication.title')}
                            message={t('AuthWrapper.LoadingAuthentication.message')} />;
  }

  if (auth.error) {
    return (
      <SigningFeedback imageKind="Auth"
                       title={t('AuthWrapper.AuthenticationError.title')}
                       message={t('AuthWrapper.AuthenticationError.message', { errorMessage: auth.error?.message })}
                       action={<>
                         <Button onClick={() => void auth.signinPopup()}>
                           {t('AuthWrapper.AuthenticationError.button')}
                         </Button>
                       </>}
      />
    );
  }

  if (!auth.isAuthenticated) {
    return (
      <SigningFeedback imageKind="Auth"
                       title={t('AuthWrapper.AuthenticationRequired.title')}
                       message={t('AuthWrapper.AuthenticationRequired.message')}
                       action={<>
                         <Button onClick={() => void auth.signinPopup()}>
                           {t('AuthWrapper.AuthenticationRequired.button')}
                         </Button>
                       </>}
      />
    );
  }

  return (<>{children}</>);
};

export default AuthWrapper;