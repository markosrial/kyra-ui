import BaseLayout from '@/modules/common/components/Layouts/BaseLayout.tsx';
import { Button, Group, ScrollArea, Text, Title } from '@mantine/core';

function FlexScrollablePage() {
  return (
    <BaseLayout>
      <BaseLayout.Header>
        <Group justify="space-between">
          <Title order={5}>Flex scrollable page</Title>
          <Button variant="subtle">Action</Button>
        </Group>
      </BaseLayout.Header>
      <BaseLayout.Main>
        <ScrollArea className="h-100">
          <article>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nunc vel
              tincidunt
              luctus,
              nibh nisl aliquam nunc, eget aliquam nisl nunc vel nisl.

              Suspendisse potenti. Donec vehicula, risus at ultricies tincidunt, mauris lorem
              fermentum erat,
              nec luctus justo lorem sit amet nisl. Integer at orci sit amet ipsum faucibus
              tincidunt.

              Vivamus luctus, sapien in feugiat fermentum, justo neque malesuada orci, sed facilisis
              lorem
              nibh ut libero. Praesent non orci sed justo tincidunt gravida.

              Curabitur sit amet lectus nec justo malesuada aliquam. Phasellus non velit vitae sem
              aliquet
              tincidunt. Sed vitae sapien id neque consequat faucibus.

              Mauris euismod, sapien non pretium tincidunt, lorem nisl aliquam nunc, eget aliquam
              nisl
              nunc
              vel nisl. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
              doloremque laudantium.

            </p>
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

export default FlexScrollablePage;
