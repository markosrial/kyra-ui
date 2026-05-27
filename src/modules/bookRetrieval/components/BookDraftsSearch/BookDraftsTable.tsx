// import React from 'react';
// import { Checkbox, LoadingOverlay, Table } from '@mantine/core';
// import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';
// import BookDraftRow from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftRow.js';
//
// export const BookDraftsTable = ({
//   drafts,
//   selectedDrafts,
//   expandedDrafts,
//   isFetching,
//   isLoadingError,
//   error,
//   toggleCheckDraft,
//   toggleCheckAll,
//   toggleExpandDraft,
// }) => {
//   if (isLoadingError) {
//     return <ErrorFeedback error={error} />;
//   }
//
//   return (
//     <>
//       <LoadingOverlay visible={isFetching} />
//       <Table stickyHeader>
//         <Table.Thead>
//           <Table.Tr>
//             <Table.Th>
//               <Checkbox
//                 checked={drafts.length > 0 && selectedDrafts.length === drafts.length}
//                 indeterminate={selectedDrafts.length > 0 && selectedDrafts.length < drafts.length}
//                 onChange={toggleCheckAll}
//               />
//             </Table.Th>
//             <Table.Th>Cover</Table.Th>
//             <Table.Th>Libro</Table.Th>
//             <Table.Th>ISBN</Table.Th>
//             <Table.Th>More</Table.Th>
//           </Table.Tr>
//         </Table.Thead>
//         <Table.Tbody>
//           {drafts.map((draft) => (
//             <BookDraftRow
//               key={draft.id}
//               draft={draft}
//               selected={selectedDrafts.includes(draft.id)}
//               expanded={expandedDrafts.includes(draft.id)}
//               onToggleCheck={() => toggleCheckDraft(draft.id)}
//               onToggleExpand={() => toggleExpandDraft(draft.id)}
//             />
//           ))}
//         </Table.Tbody>
//       </Table>
//     </>
//   );
// };
