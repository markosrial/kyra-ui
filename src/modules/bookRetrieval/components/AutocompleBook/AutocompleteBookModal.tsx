import { Modal } from '@mantine/core';
import { Carousel } from '@mantine/carousel';
import { type SearchOption, useSearchExternalBook } from '@/modules/bookRetrieval/queries/useSearchExternalBook';
import LoadingFeedback from '@/modules/common/components/Feedback/LoadingFeedback';
import ErrorFeedback from '@/modules/common/components/Feedback/ErrorFeedback';
import BookCard from '@/modules/bookRetrieval/components/AutocompleBook/BookCard';
import NoDataFeedback from '@/modules/common/components/Feedback/NoDataFeedback';
import classes from './AutocompleteBookModal.module.scss';
import { useRetrievalI18N } from '@/i18n/hooks/useRetrievalI18N';
import type { BookDetailsDto } from '@/clients/catalog/BookRetrievalDtos';

type ModalContentProps = {
  searchOption: SearchOption;
  close: () => void;
  onLoadBook: (book: BookDetailsDto) => void;
};

function ModalContent({ searchOption, close, onLoadBook }: ModalContentProps) {
  const { isFetching, isError, data, error, refetch } = useSearchExternalBook({
    ...searchOption,
    enabled: !!searchOption,
  });

  if (isFetching) {
    return <LoadingFeedback />;
  }

  if (isError) {
    return <ErrorFeedback error={error} retryFn={refetch} />;
  }

  if (!data || data.length === 0) {
    return <NoDataFeedback backFn={close} />;
  }

  return (
    <Carousel slideSize={{ base: '100%', sm: '50%' }} slideGap={{ base: 'md', sm: 'xl' }} classNames={classes}>
      {data.map((item) => (
        <Carousel.Slide key={`${item.source}::${item.book.isbn}`}>
          <BookCard book={item.book} source={item.source} onLoad={onLoadBook} />
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}

type AutocompleteBookModalProps = {
  searchOption: SearchOption | undefined;
  opened: boolean;
  close: () => void;
  onLoadBook: (book: BookDetailsDto) => void;
};

function AutocompleteBookModal({ searchOption, opened, close, onLoadBook }: AutocompleteBookModalProps) {
  const { t } = useRetrievalI18N();

  if (!searchOption) {
    return null;
  }

  return (
    <Modal opened={opened} onClose={close} title={t('AutocompleteBookModal.title')} size="lg">
      <ModalContent searchOption={searchOption} close={close} onLoadBook={onLoadBook} />
    </Modal>
  );
}

export default AutocompleteBookModal;
