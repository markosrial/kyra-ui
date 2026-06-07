import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';
import AuthorSearchTagsInput from '@/modules/catalog/components/Inputs/AuthorSearchTagsInput';
import GenreMultiSelect from '@/modules/catalog/components/Inputs/GenreMultiSelect';
import TropeMultiSelect from '@/modules/catalog/components/Inputs/TropeMultiSelect';
import { useAddBookMutation } from '@/modules/catalog/queries/useAddBookMutation';
import { checkISBN13 } from '@/modules/catalog/utils/ISBNUtils';
import ErrorContent from '@/modules/common/components/Error/ErrorContent';
import { ActionIcon, Button, Group, Modal, NumberInput, Stack, Textarea, TextInput } from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useTranslation } from 'react-i18next';
import { useMemo, useState } from 'react';
import type { SearchOption } from '@/modules/bookRetrieval/queries/useSearchExternalBook.ts';
import { useDisclosure } from '@mantine/hooks';
import AutocompleteBookModal from '@/modules/bookRetrieval/components/AutocompleBook/AutocompleteBookModal';
import { IconSearch } from '@tabler/icons-react';
import type { BookDetailsDto } from '@/clients/catalog/BookRetrievalDtos';

type AddBookModalProps = {
  opened: boolean;
  close: () => void;
};

type BookFormValues = {
  isbn: string;
  title: string;
  authors: string[];
  genres: string[];
  tropes: string[];
  published: Date | null;
  synopsis: string;
  imageLink: string;
  numPages?: number;
};

const AddBookModal = ({ opened, close }: AddBookModalProps) => {
  const [autocompleteOptions, setAutocompleteOption] = useState<SearchOption | undefined>(undefined);
  const [autocompleteOpened, { open: openAutocomplete, close: closeAutocomplete }] = useDisclosure(false);

  const { t } = useCatalogI18N();
  const { t: tc } = useCommonI18N();
  const { i18n } = useTranslation();

  const form = useForm<BookFormValues>({
    initialValues: {
      isbn: '',
      title: '',
      authors: [],
      genres: [],
      tropes: [],
      published: null,
      synopsis: '',
      imageLink: '',
      numPages: undefined,
    } satisfies BookFormValues,
    validate: {
      isbn: (value) => {
        if (value.trim().length === 0) {
          return t('BookForm.validations.isbnRequired');
        }
        if (!checkISBN13(value)) {
          return t('BookForm.validations.isbnFormat');
        }
      },
      title: (value) => !value.trim() && t('BookForm.validations.titleRequired'),
      authors: (value) => value.length === 0 && t('BookForm.validations.authorsRequired'),
      genres: (value) => value.length === 0 && t('BookForm.validations.genresRequired'),
      published: (value) => !value && t('BookForm.validations.publishedRequired'),
      synopsis: (value) => !value.trim() && t('BookForm.validations.synopsisRequired'),
    },
  });

  const { isPending, mutate: addBook } = useAddBookMutation({
    onSuccess: () => {
      notifications.show({
        title: tc('labels.completed'),
        message: t('AddBookModal.notification.successMessage'),
        color: 'green',
      });
      close();
    },
    onError: (error) => {
      notifications.show({
        title: tc('labels.error'),
        message: <ErrorContent error={error} />,
        color: 'red',
      });
    },
  });

  const formProps = useMemo(() => {
    const isbnValue = form.getInputProps('isbn').value.trim();
    const titleValue = form.getInputProps('title').value.trim();

    return {
      isbnValue,
      titleValue,
      disabledSearchByISBN: isbnValue.length === 0,
      disabledSearchByTitle: titleValue.length === 0,
    };
  }, [form]);

  const handleOpenAutocomplete = (option: SearchOption) => {
    setAutocompleteOption(option);
    openAutocomplete();
  };

  const handleCloseAutocomplete = () => {
    setAutocompleteOption(undefined);
    closeAutocomplete();
  };

  const handleLoadBook = (book: BookDetailsDto) => {
    form.setValues({
      isbn: book.isbn || '',
      title: book.title || '',
      authors: book.authors || [],
      genres: book.genres || [],
      tropes: book.tropes || [],
      published: book.published,
      synopsis: book.synopsis || '',
      imageLink: book.imageLink || '',
      numPages: book.numPages,
    });
    closeAutocomplete();
  };

  const onAddBook = async (data: BookFormValues) => {
    const bookData = {
      isbn: data.isbn.trim(),
      title: data.title.trim(),
      authors: data.authors,
      genres: data.genres,
      tropes: data.tropes,
      published: data.published!,
      synopsis: data.synopsis,
      imageLink: data.imageLink.trim().length > 0 ? data.imageLink.trim() : undefined,
      numPages: data.numPages ?? 0,
    };
    addBook(bookData);
  };

  return (
    <Modal opened={opened} onClose={close} title={t('AddBookModal.title')} size="lg">
      <Modal.Body>
        <form onSubmit={form.onSubmit(async (values) => onAddBook(values))}>
          <Stack>
            <Group grow>
              <TextInput
                {...form.getInputProps('isbn')}
                label={t('props.book.isbn')}
                placeholder={t('BookForm.placeholder.isbn')}
                type="number"
                required
                rightSection={
                  <ActionIcon
                    variant="subtle"
                    onClick={() => handleOpenAutocomplete({ searchKind: 'byIsbn', value: formProps.isbnValue })}
                    disabled={formProps.disabledSearchByISBN}
                  >
                    <IconSearch />
                  </ActionIcon>
                }
              />
            </Group>

            <Group grow>
              <TextInput
                {...form.getInputProps('title')}
                label={t('props.book.title')}
                placeholder={t('BookForm.placeholder.title')}
                required
                rightSection={
                  <ActionIcon
                    variant="subtle"
                    onClick={() => handleOpenAutocomplete({ searchKind: 'byTitle', value: formProps.titleValue })}
                    disabled={formProps.disabledSearchByTitle}
                  >
                    <IconSearch />
                  </ActionIcon>
                }
              />
            </Group>

            <AuthorSearchTagsInput
              {...form.getInputProps('authors')}
              label={t('props.book.authors')}
              placeholder={t('BookForm.placeholder.authors')}
              required
            />

            <GenreMultiSelect
              {...form.getInputProps('genres')}
              label={t('props.book.genres')}
              placeholder={t('BookForm.placeholder.genres')}
              required
              searchable
            />

            <TropeMultiSelect
              {...form.getInputProps('tropes')}
              label={t('props.book.tropes')}
              placeholder={t('BookForm.placeholder.tropes')}
              searchable
            />

            <Group grow>
              <DateInput
                {...form.getInputProps('published')}
                label={t('props.book.published.long')}
                placeholder={t('BookForm.placeholder.published')}
                required
                clearable
                locale={i18n.language}
                valueFormat="DD MMMM YYYY"
              />
              <NumberInput
                {...form.getInputProps('numPages')}
                label={t('props.book.numPages')}
                placeholder={t('BookForm.placeholder.numPages')}
              />
            </Group>

            <Textarea
              {...form.getInputProps('synopsis')}
              label={t('props.book.synopsis')}
              placeholder={t('BookForm.placeholder.synopsis')}
              required
              autosize
              minRows={3}
              maxRows={7}
            />

            <TextInput
              {...form.getInputProps('imageLink')}
              label={t('props.book.imageLink')}
              placeholder={t('BookForm.placeholder.imageLink')}
              type="url"
            />

            <Button type="submit" loading={isPending}>
              {t('AddBookModal.actions.addBook')}
            </Button>
          </Stack>
        </form>
      </Modal.Body>
      <AutocompleteBookModal
        searchOption={autocompleteOptions}
        opened={autocompleteOpened}
        close={handleCloseAutocomplete}
        onLoadBook={handleLoadBook}
      />
    </Modal>
  );
};

export default AddBookModal;
