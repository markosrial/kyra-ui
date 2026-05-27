// import React from 'react';
// import { Button, Group, Modal, Text } from '@mantine/core';
// import { notifications } from '@mantine/notifications';
// import { useDiscardBookDraftsMutation } from '@/modules/bookRetrieval/queries/useDiscardBookDraftsMutation';
//
// const DiscardDraftsModal = ({ draftIds, opened = false, close }) => {
//   const { isPending, mutate: discard } = useDiscardBookDraftsMutation({
//     onSuccess: (data) => {
//       notifications.show({
//         title: 'Success',
//         message: `${data.length} book drafts have been discarded successfully`,
//         color: 'green',
//       });
//       close();
//     },
//     notifyError: true
//   });
//
//   return (
//     <Modal opened={opened} onClose={close} title="Discard Drafts">
//       <Text>You are about to discard {draftIds.length} book drafts.</Text>
//       <Group justify="flex-end" mt="md">
//         <Button variant="light" onClick={close}>
//           Cancel
//         </Button>
//         <Button color="red" loading={isPending} onClick={() => discard(draftIds)}>
//           Confirm
//         </Button>
//       </Group>
//     </Modal>
//   );
// };
//
// export default DiscardDraftsModal;
