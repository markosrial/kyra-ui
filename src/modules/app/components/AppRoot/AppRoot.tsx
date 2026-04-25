import { initErrorCallback } from '@/clients/common/AppFetch';
import AppLayout from '@/modules/app/components/AppLayout/AppLayout';
import AuthWrapper from '@/modules/auth/components/AuthWrapper/AuthWrapper';
import ErrorContent from '@/modules/common/components/Error/ErrorContent';
import { Theme } from '@/modules/theming/Theme.ts';
import { MantineProvider } from '@mantine/core';
import { notifications, Notifications } from '@mantine/notifications';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { BrowserRouter } from 'react-router';

import 'dayjs/locale/es';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function AppRoot() {

  // Initialize error callback
  useEffect(() => {
    initErrorCallback(error => {
      notifications.show({
        title: 'Error',
        message: <ErrorContent error={error} />,
        color: 'red',
      });
    });
  }, []);


  return (
    <MantineProvider theme={Theme}>
      <Notifications />
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthWrapper>
            <AppLayout />
          </AuthWrapper>
        </BrowserRouter>
      </QueryClientProvider>
    </MantineProvider>
  );
}

export default AppRoot;
