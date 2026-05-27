// import { Card, Image, Modal, Stack } from '@mantine/core';
// import { Carousel } from '@mantine/carousel';
// import { useSearchExternalBook } from '@/modules/bookRetrieval/queries/useSearchExternalBook';
// import LoadingFeedback from '@/modules/common/components/Feedback/LoadingFeedback';
// import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';
//
// import classes from './AutocompleteBookModal.module.scss';
// import BookCard from '@/modules/bookRetrieval/components/AutocompleBook/BookCard';
// import NoDataFeedback from '@/modules/common/components/Feedback/NoDataFeedback';
//
// const ModalContent = ({ searchOptions, close, onLoadBook }) => {
//   const { isFetching, isError, data, error, refetch } = useSearchExternalBook(
//     searchOptions?.searchKind,
//     searchOptions?.value,
//     {
//       enabled: !!searchOptions,
//     }
//   );
//
//   if (isFetching) {
//     return <LoadingFeedback />;
//   }
//
//   if (isError) {
//     return <ErrorFeedback error={error} retryFn={refetch} />;
//   }
//
//   if (data.length === 0) {
//     return <NoDataFeedback backFn={close} />;
//   }
//
//   return (
//     <Carousel
//       slideSize={{ base: '100%', sm: '50%' }}
//       slideGap={{ base: 'md', sm: 'xl' }}
//       align="start"
//       classNames={classes}
//     >
//       {data.map((item) => (
//         <Carousel.Slide key={item.book.isbn}>
//           <BookCard book={item.book} source={item.source} onLoad={onLoadBook}/>
//         </Carousel.Slide>
//       ))}
//     </Carousel>
//   );
// };
//
// const AutocompleteBookModal = ({ searchOptions, opened, close, onLoadBook }) => {
//   return (
//     <Modal opened={opened} onClose={close} title="Retrieve book details" size="lg">
//       <ModalContent searchOptions={searchOptions} close={close} onLoadBook={onLoadBook}/>
//     </Modal>
//   );
// };
//
// export default AutocompleteBookModal;
