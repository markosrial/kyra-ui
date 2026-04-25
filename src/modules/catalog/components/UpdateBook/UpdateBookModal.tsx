import type { BookDto } from '@/clients/catalog/CatalogDtos.ts';
import { useCatalogI18N } from '@/i18n/hooks/useCatalogI18N.ts';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N.ts';
import AuthorSearchTagsInput from '@/modules/catalog/components/Inputs/AuthorSearchTagsInput';
import GenreMultiSelect from '@/modules/catalog/components/Inputs/GenreMultiSelect';
import TropeMultiSelect from '@/modules/catalog/components/Inputs/TropeMultiSelect';
import { useUpdateBookMutation } from '@/modules/catalog/queries/useUpdateBookMutation';
import { checkISBN13 } from '@/modules/catalog/utils/ISBNUtils.ts';
import ErrorContent from '@/modules/common/components/Error/ErrorContent';
import { Button, Group, Modal, NumberInput, Stack, Textarea, TextInput } from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useTranslation } from 'react-i18next';

type UpdateBookModalProps = {
  opened: boolean;
  close: () => void;
  book: BookDto
}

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
}

const UpdateBookModal = ({ opened, close, book }: UpdateBookModalProps) => {

  const { t } = useCatalogI18N();
  const { t: tc } = useCommonI18N();
  const { i18n } = useTranslation();

  const form = useForm({
    initialValues: {
      isbn: book?.isbn || '',
      title: book?.title || '',
      authors: book?.authors || [],
      genres: book?.genres || [],
      tropes: book?.tropes || [],
      published: book?.published || null,
      synopsis: book?.synopsis || '',
      imageLink: book?.imageLink || '',
      numPages: book?.numPages || undefined,
    },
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

  const { isPending, mutate: updateBook } = useUpdateBookMutation({
    bookId: book.id,
    onSuccess: (book) => {
      notifications.show({
        title: tc('labels.completed'),
        message: t('UpdateBookModal.notification.successMessage', { title: book.title }),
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

  const onUpdateBook = async (data: BookFormValues) => {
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
    updateBook(bookData);
  };

  return (
    <Modal opened={opened} onClose={close} title={t('UpdateBookModal.title')} size="lg">
      <form onSubmit={form.onSubmit(onUpdateBook)}>
        <Stack gap="md">
          <Group grow>
            <TextInput
              {...form.getInputProps('isbn')}
              label={t('props.book.isbn')}
              placeholder={t('BookForm.placeholder.isbn')}
              type="number"
              required
            />
          </Group>

          <Group grow>
            <TextInput
              {...form.getInputProps('title')}
              label={t('props.book.title')}
              placeholder={t('BookForm.placeholder.title')}
              required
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
              label="Publication Date"
              placeholder="Select date"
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

          <Group grow mt="xl">
            <Button variant="outline" onClick={close} disabled={isPending}>
              {tc('actions.cancel')}
            </Button>
            <Button type="submit" loading={isPending}>
              {tc('actions.saveChanges')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
};

export default UpdateBookModal;
