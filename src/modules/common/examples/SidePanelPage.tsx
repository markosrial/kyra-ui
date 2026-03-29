import BaseLayout from '@/modules/common/components/Layouts/BaseLayout.tsx';
import { Button, Drawer, Group, ScrollArea, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function SidePanelPage() {

  const [opened, { open, close }] = useDisclosure(false);


  return (
    <BaseLayout>
      <Drawer opened={opened} onClose={close}  />
      <BaseLayout.Header>
        <Group justify="space-between">
          <Title order={5}>Flex scrollable page</Title>
          <Button variant="subtle" onClick={open}>Action</Button>
        </Group>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <ScrollArea className="h-100">
          <article>
            <p>
              Aliquam erat volutpat. Pellentesque habitant morbi tristique senectus et netus et
              malesuada fames ac turpis egestas.
              Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante.

              Donec eu libero sit amet quam egestas semper. Aenean ultricies mi vitae est. Mauris
              placerat eleifend leo.
              Quisque sit amet est et sapien ullamcorper pharetra.

              Vestibulum erat wisi, condimentum sed, commodo vitae, ornare sit amet,
            </p>
          </article>
        </ScrollArea>
      </BaseLayout.Main>
      <BaseLayout.Footer>
        <Group justify="space-between">
          <Text c="dimmed">Sample footer</Text>
          <Button variant="subtle">Footer</Button>
        </Group>
      </BaseLayout.Footer>
    </BaseLayout>
  );
}

export default SidePanelPage;