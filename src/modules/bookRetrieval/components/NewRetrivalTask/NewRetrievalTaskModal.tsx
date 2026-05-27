import BookRetrievalPluginSelect
  from '@/modules/bookRetrieval/components/Inputs/BookRetrievalPluginSelect.tsx';
import GoogleBooksPluginForm
  from '@/modules/bookRetrieval/components/NewRetrivalTask/pluginForms/GoogleBooksPluginForm.tsx';
import HardcoverPluginForm
  from '@/modules/bookRetrieval/components/NewRetrivalTask/pluginForms/HarcoverPluginForm.tsx';
import { type PluginSource, PluginSources } from '@/modules/bookRetrieval/constants/PluginSource';
import { useExecuteTaskMutation } from '@/modules/bookRetrieval/queries/useExecuteTaskMutation';
import NoDataFeedback from '@/modules/common/components/Feedback/NoDataFeedback';
import { Divider, Group, Modal } from '@mantine/core';
import { useState } from 'react';

type ParamsFormSwitchProps = {
  plugin: PluginSource;
  onSuccess: () => void;
}

function ParamsFormSwitch({ plugin, onSuccess }: ParamsFormSwitchProps) {
  const { isPending, mutate: triggerTask } = useExecuteTaskMutation({ onSuccess });

  if (!plugin) return <NoDataFeedback mainText="Select a plugin to continue..." showIcon={false} />;

  return (
    <>
      {plugin === PluginSources.GOOGLE &&
        <GoogleBooksPluginForm loading={isPending} onSubmit={triggerTask} />}
      {plugin === PluginSources.HARDCOVER &&
        <HardcoverPluginForm loading={isPending} onSubmit={triggerTask} />}
    </>
  );
};

type NewRetrievalTaskModalProps = {
  opened: boolean;
  close: () => void;
}

function NewRetrievalTaskModal({ opened, close }: NewRetrievalTaskModalProps) {

  const [plugin, setPlugin] = useState<PluginSource>(PluginSources.GOOGLE);

  return (
    <>
      <Modal opened={opened} onClose={close} title="Run books retrieval task" size="lg">
        <Group mb="md">
          <BookRetrievalPluginSelect
            value={plugin}
            onChange={(value) => setPlugin(value as PluginSource)}
            label="Source plugin"
            placeholder="Select a plugin"
            withAsterisk
            allowDeselect={false}
          />
        </Group>
        <Divider mb="md" />
        <ParamsFormSwitch plugin={plugin} onSuccess={() => close()} />
      </Modal>
    </>
  );
};

export default NewRetrievalTaskModal;
