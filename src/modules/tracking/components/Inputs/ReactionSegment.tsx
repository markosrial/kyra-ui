import { SegmentedControl, type SegmentedControlProps } from '@mantine/core';
import useTrackingOptions from '@/modules/tracking/store/useTrackingOptions';
import { useMemo } from 'react';

const reactionOrder: Record<string, number> = {
  HAPPY: 1,
  LAUGHING: 2,
  THINKING: 3,
  SAD: 4,
  CRYING: 5,
};

type ReactionSegmentProps = Omit<SegmentedControlProps, 'data'>;

function ReactionSegment({ ...props }: ReactionSegmentProps) {
  const { reactions } = useTrackingOptions();

  const reactionOptions = useMemo(() => {
    if (!reactions) {
      return [];
    }

    return reactions
      .sort((a, b) => {
        const orderA = reactionOrder[a.name] ?? 999;
        const orderB = reactionOrder[b.name] ?? 999;

        return orderA - orderB;
      })
      .map((reaction) => ({
        value: reaction.name,
        label: reaction.emoji,
      }));
  }, [reactions]);

  return <SegmentedControl {...props} data={reactionOptions} size="md" />;
}

export default ReactionSegment;
