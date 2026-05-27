// import BaseLayout from '@/modules/common/components/Layouts/BaseLayout';
// import { Card } from '@mantine/core';
// import React, { useEffect, useState } from 'react';
// import BookDraftsPagination from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsPagination.js';
// import BookDraftsHeader from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsHeader.js';
// import { BookDraftsTable } from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsTable';
//
// const BookDraftsSearch = ({ data, isFetching, isLoadingError, error }) => {
//   const [selectedDrafts, setSelectedDrafts] = useState([]);
//   const [expandedDrafts, setExpandedDrafts] = useState([]);
//
//   const { items: drafts = [], totalPages: totalPages = 0 } = data || {};
//   const draftIds = drafts.map((draft) => draft.id);
//
//   // Data change effects
//   useEffect(() => {
//     // No data -> reset
//     if (!data?.items) {
//       setSelectedDrafts([]);
//       setExpandedDrafts([]);
//       return;
//     }
//     // Remove not available drafts when data changes -> Keep previous selected adn expanded
//     // This solves cases like reload with the same page / size recreates the same data
//     const newDrafts = data.items.map((draft) => draft.id);
//     setSelectedDrafts((prev) => prev.filter((id) => newDrafts.includes(id)));
//     setExpandedDrafts((prev) => prev.filter((id) => newDrafts.includes(id)));
//   }, [data]);
//
//   const toggleCheckAll = () => {
//     // If the same number, this means all drafts selected. In this case we clean the selected
//     // drafts. Otherwise, we select all current drafts
//     setSelectedDrafts(
//       selectedDrafts.length === drafts.length ? [] : drafts.map((draft) => draft.id)
//     );
//   };
//
//   const toggleCheckDraft = (draftId) => {
//     setSelectedDrafts((currentSelected) =>
//       currentSelected.includes(draftId)
//         ? currentSelected.filter((id) => id !== draftId)
//         : [...currentSelected, draftId]
//     );
//   };
//
//   const toggleExpandDraft = (draftId) => {
//     setExpandedDrafts((currentSelected) =>
//       currentSelected.includes(draftId)
//         ? currentSelected.filter((id) => id !== draftId)
//         : [...currentSelected, draftId]
//     );
//   };
//
//   return (
//     <Card className="flex-0-1-auto" shadow="sm" padding="md" radius="md" withBorder>
//       <BaseLayout
//         header={
//           <BookDraftsHeader
//             draftIds={draftIds}
//             selectedDrafts={selectedDrafts}
//             expandedDrafts={expandedDrafts}
//             setExpandedDrafts={setExpandedDrafts}
//           />
//         }
//         footer={<BookDraftsPagination totalPages={totalPages} />}
//       >
//         <BookDraftsTable
//           drafts={drafts}
//           selectedDrafts={selectedDrafts}
//           expandedDrafts={expandedDrafts}
//           toggleCheckDraft={toggleCheckDraft}
//           toggleCheckAll={toggleCheckAll}
//           toggleExpandDraft={toggleExpandDraft}
//           isFetching={isFetching}
//           isLoadingError={isLoadingError}
//           error={error}
//         />
//       </BaseLayout>
//     </Card>
//   );
// };
//
// export default BookDraftsSearch;
