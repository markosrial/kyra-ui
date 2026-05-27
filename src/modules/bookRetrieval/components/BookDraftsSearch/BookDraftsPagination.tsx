// import { useDispatch, useSelector } from 'react-redux';
// import { getPagination, setPage, setSize } from '@/modules/bookRetrieval/store/draftsSearchPaginationSlice';
// import { Group, Pagination, Select } from '@mantine/core';
// import React from 'react';
//
// const BookDraftsPagination = ({totalPages}) => {
//
//   const pageSizeOptions = ['20', '50', '100'];
//   const { page, size } = useSelector(getPagination);
//   const dispatch = useDispatch();
//
//
//   const onChangePage = (newPage) => dispatch(setPage(newPage - 1));
//   const onChangeSize = (newSize) => dispatch(setSize(Number(newSize)));
//
//   if (totalPages == null) {
//     return null;
//   }
//
//   return (
//     <Group justify="center" mt="md" grow>
//       <Pagination value={page + 1} onChange={onChangePage} total={totalPages} />
//       <Select
//         size="sm"
//         w={80}
//         maw={80}
//         withCheckIcon={false}
//         value={size.toString()}
//         onChange={onChangeSize}
//         data={pageSizeOptions}
//         allowDeselect={false}
//       />
//     </Group>
//   );
// };
//
// export default BookDraftsPagination;