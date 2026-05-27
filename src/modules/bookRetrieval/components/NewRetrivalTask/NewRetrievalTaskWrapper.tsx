import NewRetrievalTaskModal
  from '@/modules/bookRetrieval/components/NewRetrivalTask/NewRetrievalTaskModal.js';
import { Button, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPlus } from '@tabler/icons-react';

function NewRetrievalTaskWrapper() {

  const [opened, { open, close }] = useDisclosure(false);

  return (
    <Group>
      <Button variant="transparent" c="wine.8" p={0}
              leftSection={<IconPlus size={16} />}
              onClick={open}>
        New task
      </Button>
      <NewRetrievalTaskModal opened={opened} close={close} />
    </Group>
  );

}

export default NewRetrievalTaskWrapper;

