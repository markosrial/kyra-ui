// import React from 'react';
// import { notifications } from '@mantine/notifications';
// import { Button, Group, Modal, Text } from '@mantine/core';
// import { useCompleteBookDraftsMutation } from '@/modules/bookRetrieval/queries/useCompleteBookDraftsMutation';
//
// const CompleteDraftsModal = ({ draftIds, opened = false, close }) => {
//   const { isPending, mutate: complete } = useCompleteBookDraftsMutation({
//     onSuccess: (data) => {
//       notifications.show({
//         title: 'Success',
//         message: `Added ${data.length} books to catalog successfully`,
//         color: 'green',
//       });
//       close();
//     },
//     notifyError: true,
//   });
//
//   return (
//     <Modal opened={opened} onClose={close} title="Discard Drafts">
//       <Text>You are about to add {draftIds.length} book to catalog.</Text>
//       <Group justify="flex-end" mt="md">
//         <Button variant="light" onClick={close}>
//           Cancel
//         </Button>
//         <Button color="green" loading={isPending} onClick={() => complete(draftIds)}>
//           Confirm
//         </Button>
//       </Group>
//     </Modal>
//   );
// };
//
// export default CompleteDraftsModal;
