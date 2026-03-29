import AppHeader from '@/modules/app/components/AppHeader/AppHeader.tsx';
import SidebarRoutes from '@/modules/app/components/SidebarRoutes/SidebarRoutes.tsx';
import FlexScrollablePage from '@/modules/common/examples/FlexScrollablePage.tsx';
import ScrollablePage from '@/modules/common/examples/ScrollablePage.tsx';
import SidePanelPage from '@/modules/common/examples/SidePanelPage.tsx';
import NotFoundPage from '@/modules/common/pages/NotFoundPage/NotFoundPage.tsx';
import { AppShell, AppShellHeader, AppShellMain, AppShellNavbar, ScrollArea } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Route, Routes } from 'react-router';

import classes from './AppLayout.module.scss';

function AppLayout() {

  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <AppShell
      header={{ height: { base: 58, md: 64 } }}
      navbar={{
        width: 300,
        breakpoint: 'md',
        collapsed: { mobile: !opened, desktop: true },
      }}
      padding="md"
    >
      <AppShellHeader>
        <AppHeader opened={opened} toggle={toggle} />
      </AppShellHeader>
      <AppShellNavbar className={classes.root} p="md">
        <ScrollArea>
          <SidebarRoutes closeSidebar={close} />
        </ScrollArea>
      </AppShellNavbar>
      <AppShellMain className={classes.main}>
        <Routes>
          <Route index path="/" element={<ScrollablePage />} />
          <Route path="/nav/aa" element={<FlexScrollablePage />} />
          <Route path="/nav/bb" element={<SidePanelPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShellMain>
    </AppShell>
  );

}

export default AppLayout;