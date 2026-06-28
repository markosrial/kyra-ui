import { Button, Divider, Fieldset, Group, Input, Modal, Rating, Stack, TagsInput, TextInput } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import { DateInput } from '@mantine/dates';
import { notifications } from '@mantine/notifications';

import type { TrackerDto, TrackerParamsDto } from '@/clients/catalog/TrackingDtos';
import ErrorContent from '@/modules/common/components/Error/ErrorContent';
import { useUpdateTrackerMutation } from '@/modules/tracking/queries/useUpdateTrackerMutation';
import { IconSubtitlesEdit } from '@tabler/icons-react';
import type { TrackerStatus } from '@/modules/tracking/constants/TrackerStatus';
import type { BookFormat } from '@/modules/tracking/constants/BookFormat';
import BookFormatSegment from '@/modules/tracking/components/Inputs/BookFormatSegment';
import TrackerStatusSelect from '@/modules/tracking/components/Inputs/TrackerStatusSelect';
import ReactionSegment from '@/modules/tracking/components/Inputs/ReactionSegment';
import { useTrackingI18N } from '@/i18n/hooks/useTrackingI18N';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

type TrackerFormValues = {
  bookId: string;
  bookTitle: string;
  format: BookFormat;
  status: TrackerStatus;
  rating?: number;
  loveRating?: number;
  plotRating?: number;
  endingRating?: number;
  reaction?: string;
  favouriteCharacter?: string;
  favShipA?: string;
  favShipB?: string;
  favouriteChapters: string[];
  startDate?: Date | null;
  finishDate?: Date | null;
  dropDate?: Date | null;
};

function UpdateTracker({ tracker }: { tracker: TrackerDto }) {
  const [opened, { open, close }] = useDisclosure(false);

  const { t } = useTrackingI18N();
  const { t: tc } = useCommonI18N();

  const form = useForm<TrackerFormValues>({
    initialValues: {
      bookId: tracker.bookId,
      bookTitle: tracker.bookTitle,
      format: tracker.format as BookFormat,
      status: tracker.status as TrackerStatus,
      rating: tracker.rating,
      loveRating: tracker.criteriaRatings?.love,
      plotRating: tracker.criteriaRatings?.plot,
      endingRating: tracker.criteriaRatings?.ending,
      reaction: tracker.reaction ?? '',
      favouriteCharacter: tracker.favouriteCharacter ?? '',
      favShipA: tracker.favouriteShip?.characterA ?? '',
      favShipB: tracker.favouriteShip?.characterB ?? '',
      favouriteChapters: tracker.favouriteChapters ?? [],
      startDate: tracker.startDate ?? null,
      finishDate: tracker.finishDate ?? null,
      dropDate: tracker.dropDate ?? null,
    },
    validate: {
      rating: (value) => (value != null && (value < 1 || value > 5) ? t('TrackerForm.validations.ratingRange') : null),
      loveRating: (value) =>
        value != null && (value < 1 || value > 5) ? t('TrackerForm.validations.ratingRange') : null,
      plotRating: (value) =>
        value != null && (value < 1 || value > 5) ? t('TrackerForm.validations.ratingRange') : null,
      endingRating: (value) =>
        value != null && (value < 1 || value > 5) ? t('TrackerForm.validations.ratingRange') : null,
      favShipA: (_, values) =>
        (values.favShipA || values.favShipB) && !values.favShipA?.trim()
          ? t('TrackerForm.validations.characterRequired')
          : null,
      favShipB: (_, values) =>
        (values.favShipA || values.favShipB) && !values.favShipB?.trim()
          ? t('TrackerForm.validations.characterRequired')
          : null,
      startDate: (_, values) => {
        const { status, startDate } = values;

        if (status === 'READING' || status === 'FINISHED' || status === 'DROPPED') {
          if (!startDate) {
            return t('TrackerForm.validations.startDateRequired');
          }
        }
        return null;
      },
      finishDate: (_, values) => {
        const { status, startDate, finishDate } = values;

        if (status === 'FINISHED') {
          if (!finishDate) {
            return t('TrackerForm.validations.finishDateRequired');
          }
          if (startDate && finishDate < startDate) {
            return t('TrackerForm.validations.finishAfterStart');
          }
        }
        return null;
      },
      dropDate: (_, values) => {
        const { status, startDate, dropDate } = values;

        if (status === 'DROPPED') {
          if (!dropDate) {
            return t('TrackerForm.validations.dropDateRequired');
          }
          if (startDate && dropDate < startDate) {
            return t('TrackerForm.validations.dropAfterStart');
          }
        }
        return null;
      },
    },
  });

  const { mutate: updateTracker, isPending } = useUpdateTrackerMutation({
    trackerId: tracker.id,

    onSuccess: () => {
      notifications.show({
        title: tc('labels.completed'),
        message: t('UpdateTrackerModal.notification.successMessage'),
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

  // Status checks
  const status = form.values.status;
  const STATUS_WITH_START_DATE: TrackerStatus[] = ['READING', 'FINISHED', 'DROPPED'];
  const showStartDate = STATUS_WITH_START_DATE.includes(status);
  const showFinishDate = status === 'FINISHED';
  const showDropDate = status === 'DROPPED';

  const onSubmit = (data: TrackerFormValues) => {
    const hasShip = data.favShipA && data.favShipB;
    const hasCriteria = data.loveRating || data.plotRating || data.endingRating;

    const payload: TrackerParamsDto = {
      bookId: data.bookId,
      bookTitle: data.bookTitle,
      format: data.format,
      status: data.status,
      rating: data.rating,
      criteriaRatings: hasCriteria
        ? {
            love: data.loveRating,
            plot: data.plotRating,
            ending: data.endingRating,
          }
        : undefined,
      reaction: data.reaction || undefined,
      favouriteCharacter: data.favouriteCharacter || undefined,
      favouriteShip: hasShip
        ? {
            characterA: data.favShipA!,
            characterB: data.favShipB!,
          }
        : undefined,
      favouriteChapters: data.favouriteChapters,
      startDate: showStartDate ? (data.startDate ?? undefined) : undefined,
      finishDate: showFinishDate ? (data.finishDate ?? undefined) : undefined,
      dropDate: showDropDate ? (data.dropDate ?? undefined) : undefined,
    };

    updateTracker(payload);
  };

  return (
    <>
      <Button
        variant="subtle"
        radius="md"
        c="wine.9"
        size="xs"
        leftSection={<IconSubtitlesEdit size={20} />}
        onClick={() => {
          form.reset();
          open();
        }}
      >
        {tc('actions.modify')}
      </Button>

      <Modal title={t('UpdateTrackerModal.title')} opened={opened} onClose={close} size="lg">
        <form onSubmit={form.onSubmit(onSubmit)}>
          <Stack gap="md">
            {/* BOOK INFO (read-only) */}
            <TextInput variant="filled" value={tracker.bookTitle} label={t('props.tracker.bookTitle')} readOnly />

            <Divider label={t('TrackerForm.dividers.details')} labelPosition="center" mt="xs" mb={0} />

            {/* FORMAT */}
            <Input.Wrapper label={t('props.tracker.format')}>
              <Group grow>
                <BookFormatSegment {...form.getInputProps('format')} />
              </Group>
            </Input.Wrapper>

            {/* STATUS */}
            <Stack>
              <TrackerStatusSelect
                label={t('props.tracker.status')}
                placeholder={t('TrackerForm.placeholder.status')}
                {...form.getInputProps('status')}
                allowDeselect={false}
              />
              <Group grow>
                {showStartDate && (
                  <DateInput
                    {...form.getInputProps('startDate')}
                    label={t('props.tracker.startDate')}
                    placeholder={t('TrackerForm.placeholder.startDate')}
                    clearable
                  />
                )}
                {showFinishDate && (
                  <DateInput
                    {...form.getInputProps('finishDate')}
                    label={t('props.tracker.finishDate')}
                    placeholder={t('TrackerForm.placeholder.finishDate')}
                    clearable
                  />
                )}
                {showDropDate && (
                  <DateInput
                    {...form.getInputProps('dropDate')}
                    label={t('props.tracker.dropDate')}
                    placeholder={t('TrackerForm.placeholder.dropDate')}
                    clearable
                  />
                )}
              </Group>
            </Stack>

            <Divider label={t('TrackerForm.dividers.rating')} labelPosition="center" mt="xs" mb={0} />

            {/* REACTION */}
            <Input.Wrapper label={t('props.tracker.reaction')}>
              <Group grow>
                <ReactionSegment {...form.getInputProps('reaction')} size="md" />
              </Group>
            </Input.Wrapper>

            {/* RATING */}
            <Input.Wrapper label={t('TrackerForm.labels.overallRating')}>
              <Rating {...form.getInputProps('rating')} />
            </Input.Wrapper>

            {/* CRITERIA */}

            <Group grow justify="space-between">
              <Input.Wrapper label={t('props.tracker.plot')}>
                <Rating {...form.getInputProps('plotRating')} />
              </Input.Wrapper>

              <Input.Wrapper label={t('props.tracker.ending')}>
                <Rating {...form.getInputProps('endingRating')} />
              </Input.Wrapper>

              <Input.Wrapper label={t('props.tracker.love')}>
                <Rating {...form.getInputProps('loveRating')} />
              </Input.Wrapper>
            </Group>

            <Divider label={t('TrackerForm.dividers.favourites')} labelPosition="center" mt="xs" mb={0} />

            {/* FAV CHARACTER */}
            <TextInput
              {...form.getInputProps('favouriteCharacter')}
              label={t('props.tracker.favouriteCharacter')}
              placeholder={t('TrackerForm.placeholder.favCharacter')}
            />

            {/* FAV SHIP */}
            <Fieldset legend={t('props.tracker.favouriteShip')} variant="filled">
              <TextInput
                {...form.getInputProps('favShipA')}
                label={t('props.tracker.favouriteShipCharacterA')}
                placeholder={t('TrackerForm.placeholder.favShipCharacterA')}
                mb="xs"
              />
              <TextInput
                {...form.getInputProps('favShipB')}
                label={t('props.tracker.favouriteShipCharacterB')}
                placeholder={t('TrackerForm.placeholder.favShipCharacterB')}
              />
            </Fieldset>

            {/* CHAPTERS */}
            <TagsInput
              {...form.getInputProps('favouriteChapters')}
              label={t('props.tracker.favouriteChapters')}
              placeholder={t('TrackerForm.placeholder.favChapters')}
              max={10}
            />

            {/* ACTIONS */}
            <Group grow mt="xl">
              <Button variant="outline" onClick={close} disabled={isPending}>
                {tc('actions.cancel')}
              </Button>

              <Button type="submit" loading={isPending}>
                {t('UpdateTrackerModal.actions.updateTracker')}
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>
    </>
  );
}

export default UpdateTracker;
