// import { Button, ButtonGroup, Group, Text, Tooltip } from '@mantine/core';
// import { IconCheck, IconMaximize, IconMinimize, IconTrash } from '@tabler/icons-react';
// import React from 'react';
// import CompleteDraftsModal from '@/modules/bookRetrieval/components/CompleteDraftsModal/CompleteDraftsModal';
// import DiscardDraftsModal from '@/modules/bookRetrieval/components/DiscardDraftsModal/DiscardDraftsModal';
// import { useDisclosure } from '@mantine/hooks';
//
// const BookDraftsHeader = ({
//   draftIds,
//   selectedDrafts,
//   expandedDrafts,
//   setExpandedDrafts,
// }) => {
//   const [openedComplete, { open: openCompleteModal, close: closeCompleteModal }] =
//     useDisclosure(false);
//   const [openedDiscard, { open: openDiscardModal, close: closeDiscardModal }] =
//     useDisclosure(false);
//
//   return (
//     <Group justify="space-between" align="center" mb="md">
//       <Text component="span">Book Drafts</Text>
//       <ButtonGroup>
//         <Tooltip label="Complete Selected">
//           <Button
//             variant="light"
//             color="green"
//             disabled={selectedDrafts.length === 0}
//             onClick={openCompleteModal}
//           >
//             <IconCheck size={16} />
//           </Button>
//         </Tooltip>
//         <Tooltip label="Discard Selected">
//           <Button
//             variant="light"
//             color="red"
//             disabled={selectedDrafts.length === 0}
//             onClick={openDiscardModal}
//           >
//             <IconTrash size={16} />
//           </Button>
//         </Tooltip>
//         <Tooltip label="Expand All">
//           <Button
//             variant="light"
//             onClick={() => setExpandedDrafts(draftIds)}
//             disabled={expandedDrafts.length === draftIds.length}
//           >
//             <IconMaximize size={16} />
//           </Button>
//         </Tooltip>
//         <Tooltip label="Collapse All">
//           <Button
//             variant="light"
//             onClick={() => setExpandedDrafts([])}
//             disabled={expandedDrafts.length === 0}
//           >
//             <IconMinimize size={16} />
//           </Button>
//         </Tooltip>
//       </ButtonGroup>
//       <CompleteDraftsModal
//         opened={openedComplete}
//         close={closeCompleteModal}
//         draftIds={selectedDrafts}
//       />
//       <DiscardDraftsModal
//         opened={openedDiscard}
//         close={closeDiscardModal}
//         draftIds={selectedDrafts}
//       />
//     </Group>
//   );
// };
//
// export default BookDraftsHeader;
