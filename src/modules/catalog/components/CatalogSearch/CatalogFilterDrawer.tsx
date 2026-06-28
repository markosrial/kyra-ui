import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N';
import classes from '@/modules/catalog/components/CatalogSearch/CatalogFilterDrawer.module.scss';
import AuthorSearchMultiSelect from '@/modules/catalog/components/Inputs/AuthorSearchMultiSelect';
import GenreMultiSelect from '@/modules/catalog/components/Inputs/GenreMultiSelect';
import TropeMultiSelect from '@/modules/catalog/components/Inputs/TropeMultiSelect';
import useCatalogFilters from '@/modules/catalog/store/useCatalogFilters';
import useCatalogSearch from '@/modules/catalog/store/useCatalogSearch';
import { Button, Drawer, Group, ScrollArea, Stack } from '@mantine/core';
import { MonthPickerInput } from '@mantine/dates';
import { IconClearAll, IconFilter } from '@tabler/icons-react';

type CatalogFilterDrawerProps = {
  opened: boolean;
  close: () => void;
};

function CatalogFilterDrawer({ opened, close }: CatalogFilterDrawerProps) {
  const { setFilter, cleanFilters, ...state } = useCatalogFilters();
  const { authors, genres, tropes, fromDate, toDate } = state;
  const { applyFilters } = useCatalogSearch();

  const { t } = useCatalogI18N();

  const onCleanFilters = () => {
    cleanFilters();
  };

  const onSearch = () => {
    applyFilters(state);
    close();
  };

  return (
    <Drawer
      classNames={{
        content: classes.content,
        body: classes.body,
      }}
      offset={8}
      radius="md"
      opened={opened}
      onClose={close}
      title={t('CatalogPage.filterDrawer.title')}
    >
      <Stack className={classes.stack} align="stretch" justify="space-between" gap="md">
        <ScrollArea>
          <Stack>
            <Group grow>
              <AuthorSearchMultiSelect
                label={t('props.book.authors')}
                value={authors}
                onChange={(e) => setFilter('authors', e)}
                maxValues={3}
                placeholder={t('CatalogPage.filterDrawer.authorsPlaceholder', { max: 3 })}
                clearable
              />
            </Group>
            <Group grow>
              <GenreMultiSelect
                label={t('props.book.genre')}
                value={genres}
                onChange={(e) => setFilter('genres', e)}
                searchable
                maxValues={3}
                placeholder={t('CatalogPage.filterDrawer.genrePlaceholder', { max: 3 })}
                hidePickedOptions
                clearable
              />
            </Group>
            <Group grow>
              <TropeMultiSelect
                label={t('props.book.trope')}
                value={tropes}
                onChange={(e) => setFilter('tropes', e)}
                searchable
                maxValues={5}
                placeholder={t('CatalogPage.filterDrawer.tropePlaceholder', { max: 5 })}
                hidePickedOptions
                clearable
              />
            </Group>
            <Group grow>
              <MonthPickerInput
                label={t('props.book.fromDate')}
                placeholder={t('CatalogPage.filterDrawer.fromDatePlaceholder')}
                value={fromDate}
                onChange={(e) => setFilter('fromDate', e)}
                clearable
              />
              <MonthPickerInput
                label={t('props.book.toDate')}
                placeholder={t('CatalogPage.filterDrawer.toDatePlaceholder')}
                value={toDate}
                onChange={(e) => setFilter('toDate', e)}
                clearable
              />
            </Group>
          </Stack>
        </ScrollArea>
        <Group grow>
          <Button
            variant="outline"
            disabled={false /*isLoading*/}
            onClick={onCleanFilters}
            leftSection={<IconClearAll size={16} />}
          >
            {t('CatalogPage.filterDrawer.cleanButton')}
          </Button>
          <Button onClick={onSearch} leftSection={<IconFilter size={16} />}>
            {t('CatalogPage.filterDrawer.applyButton')}
          </Button>
        </Group>
      </Stack>
    </Drawer>
  );
}

export default CatalogFilterDrawer;
