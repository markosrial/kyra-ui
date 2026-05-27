// import BookDraftsSearch from '@/modules/bookRetrieval/components/BookDraftsSearch/BookDraftsSearch';
// import { useSearchBookDrafts } from '@/modules/bookRetrieval/queries/useSearchBookDrafts';
// import { Button, Container, Group } from '@mantine/core';
// import { IconRefresh } from '@tabler/icons-react';
// import { keepPreviousData } from '@tanstack/react-query';
//
// const BookDraftsPage = () => {
//   const { page, size } = { page: 0, size: 20 };
//   const { data, isFetching, isLoadingError, error, refetch } = useSearchBookDrafts({
//     page,
//     size,
//     placeholderData: keepPreviousData,
//   });
//
//   return (
//     <Container className="display-flex-col h-100 w-100">
//       {!isLoadingError && (
//         <Group justify="flex-end">
//           <Button
//             variant="transparent"
//             leftSection={<IconRefresh size={16} />}
//             disabled={isFetching}
//             onClick={() => refetch()}
//             mb="md"
//           >
//             Refresh
//           </Button>
//         </Group>
//       )}
//       <BookDraftsSearch data={data} isFetching={isFetching} isLoadingError={isLoadingError} error={error}/>
//     </Container>
//   );
// };
//
// export default BookDraftsPage;
