import AppRoot from '@/modules/app/components/AppRoot/AppRoot.tsx';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider, type AuthProviderProps } from 'react-oidc-context';
import './i18n';

import '@assets/styles/global.scss';
import './main.css';


const oidcConfig: AuthProviderProps = {
  authority: globalThis.runtimeEnv.KYRA_UI_OIDC_AUTHORITY_URL,
  client_id: globalThis.runtimeEnv.KYRA_UI_OIDC_CLIENT_ID,
  redirect_uri: `${window.location.origin}/`,
  post_logout_redirect_uri: `${window.location.origin}/`,
  silent_redirect_uri: `${window.location.origin}/silent-renew.html`,
  response_type: 'code',
  scope: 'openid profile email',
  automaticSilentRenew: true,
  loadUserInfo: true,

  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },

};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider {...oidcConfig}>
      <AppRoot />
    </AuthProvider>
  </StrictMode>,
);
