import NewRetrievalTaskModal from '@/modules/bookRetrieval/components/NewRetrivalTask/NewRetrievalTaskModal.js';
import { Button, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPlus } from '@tabler/icons-react';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';

function NewRetrievalTaskWrapper() {
  const [opened, { open, close }] = useDisclosure(false);

  const { t } = useRetrievalI18N();

  return (
    <Group>
      <Button variant="transparent" c="wine.8" p={0} leftSection={<IconPlus size={16} />} onClick={open}>
        {t('RetrievalTasksPage.header.newTask')}
      </Button>
      <NewRetrievalTaskModal opened={opened} close={close} />
    </Group>
  );
}

export default NewRetrievalTaskWrapper;
