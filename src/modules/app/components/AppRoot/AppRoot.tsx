import AppLayout from '@/modules/app/components/AppLayout/AppLayout.tsx';
import AuthWrapper from '@/modules/auth/components/AuthWrapper/AuthWrapper.tsx';
import { Theme } from '@/modules/theming/Theme.ts';
import { MantineProvider } from '@mantine/core';
import { BrowserRouter } from 'react-router';

function AppRoot() {

  return (
    <MantineProvider theme={Theme}>
      <BrowserRouter>
        <AuthWrapper>
          <AppLayout />
        </AuthWrapper>
      </BrowserRouter>
    </MantineProvider>
  );
}

export default AppRoot;
