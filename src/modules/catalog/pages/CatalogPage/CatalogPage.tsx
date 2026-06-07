import { UserRoles } from '@/clients/keycloak/RoleEnum';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';
import useUserHasRole from '@/modules/auth/hooks/useUserHasRole';
import AddBookModal from '@/modules/catalog/components/AddBook/AddBookModal';
import CatalogFilterDrawer from '@/modules/catalog/components/CatalogSearch/CatalogFilterDrawer';
import CatalogSearchBar from '@/modules/catalog/components/CatalogSearch/CatalogSearchBar';
import CatalogSearchResults from '@/modules/catalog/components/CatalogSearchResults/CatalogSearchResults';
import useCountFilters from '@/modules/catalog/hooks/useCountFilters';
import useLoadCatalogOptionsEffect from '@/modules/catalog/hooks/useLoadCatalogOptionsEffect';
import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
import { Button, Container, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconFilter, IconPlus } from '@tabler/icons-react';

function CatalogPage() {
  // Load Catalog Page required options
  useLoadCatalogOptionsEffect();

  const [opened, { open, close }] = useDisclosure(false);
  const [addBookOpened, { open: openAddBook, close: closeAddBook }] =
    useDisclosure(false);
  const numFilters = useCountFilters();
  const manageCatalog = useUserHasRole(UserRoles.MANAGE_CATALOG);

  const { t } = useCatalogI18N();
  const { t: tc } = useCommonI18N();

  return (
    <BaseLayout className="p-md">
      <BaseLayout.Header>
        <Container mb="lg">
          <Group justify="space-between" align="center" mb="md">
            <Stack gap={0}>
              <Title order={1} fw={300} c="dark">
                {t('CatalogPage.title')}
              </Title>
              <Text c="dimmed" size="sm">
                {t('CatalogPage.subtitle')}
              </Text>
            </Stack>
            {manageCatalog && (
              <Button variant="transparent" c="wine.8" onClick={openAddBook} leftSection={<IconPlus size={16} />}>
                {t('CatalogPage.button.addBook')}
              </Button>
            )}
          </Group>
          <Stack mb="md">
            <CatalogSearchBar />
          </Stack>
          <Group justify="space-between" align="center" mb="lg">
            <Text c="wine.9" fw={400} size="sm">
              {tc('labels.visualization')}
            </Text>
            <Button
              variant="default"
              radius="md"
              c="wine.9"
              size="xs"
              onClick={() => open()}
              leftSection={<IconFilter size={16} />}
            >
              {tc('labels.filters')}
              {numFilters > 0 && ` (${numFilters})`}
            </Button>
          </Group>
          <CatalogFilterDrawer opened={opened} close={close} />
          <AddBookModal opened={addBookOpened} close={closeAddBook} />
        </Container>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <CatalogSearchResults />
      </BaseLayout.Main>
    </BaseLayout>
  );
}

export default CatalogPage;
