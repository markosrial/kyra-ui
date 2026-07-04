import AppHeader from '@/modules/app/components/AppHeader/AppHeader';
import SidebarRoutes from '@/modules/app/components/SidebarRoutes/SidebarRoutes';
import RetrievalTasksHistoryPage from '@/modules/bookRetrieval/pages/RetrievalTaskHistoryPage/RetrievalTasksHistoryPage';
import RetrievalTasksPage from '@/modules/bookRetrieval/pages/RetrievalTasksPage/RetrievalTasksPage';
import BookDetailsPage from '@/modules/catalog/pages/BookDetailsPage/BookDetailsPage';
import CatalogPage from '@/modules/catalog/pages/CatalogPage/CatalogPage';
import NotFoundPage from '@/modules/common/pages/NotFoundPage/NotFoundPage';
import BookDraftsPage from '@/modules/bookRetrieval/pages/BookDraftsPage/BookDraftsPage';
import TrackerDiaryPage from '@/modules/tracking/pages/TrackerDiaryPage/TrackerDiaryPage';
import { AppShell, AppShellHeader, AppShellMain, AppShellNavbar, ScrollArea } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Navigate, Route, Routes } from 'react-router';

import classes from './AppLayout.module.scss';

function AppLayout() {
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <AppShell
      header={{ height: { base: 57, md: 64 } }}
      navbar={{
        width: 300,
        breakpoint: 'md',
        collapsed: { mobile: !opened, desktop: true },
      }}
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
          <Route index path="/" element={<Navigate to="/catalog/books" replace />} />
          <Route path="/catalog/books" element={<CatalogPage />} />
          <Route path="/catalog/books/:bookId" element={<BookDetailsPage />} />
          <Route path="/book-retrieval" element={<RetrievalTasksPage />} />
          <Route path="/book-retrieval/history" element={<RetrievalTasksHistoryPage />} />
          <Route path="/book-drafts" element={<BookDraftsPage />} />
          <Route path="/tracking/my-diary" element={<TrackerDiaryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShellMain>
    </AppShell>
  );
}

export default AppLayout;
