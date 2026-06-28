import type { BookReactionDto } from '@/clients/catalog/TrackingDtos';
import useTrackingOptions from '@/modules/tracking/store/useTrackingOptions';
import { Text, type TextProps } from '@mantine/core';
import { useCommonI18N } from '@/i18n/hooks/useCommonI18N';

type ReactionSegmentProps = {
  value?: string;
} & TextProps;

function ReactionEmoji({ value, ...props }: ReactionSegmentProps) {
  const { reactions } = useTrackingOptions();
  const { t } = useCommonI18N();

  const reaction = reactions.find((reaction: BookReactionDto) => reaction.name === value);

  if (!reaction) return <Text {...props}>{t('labels.noData')}</Text>;

  return (
    <Text {...props} size="xl">
      {reaction.emoji}
    </Text>
  );
}

export default ReactionEmoji;
