import { Center, SegmentedControl, type SegmentedControlProps } from '@mantine/core';
import useTrackingOptions from '@/modules/tracking/store/useTrackingOptions';
import { useEnumIntl } from '@/i18n/hooks/useEnumIntl';
import { useMemo } from 'react';
import { BookFormats, getBookFormat } from '@/modules/tracking/constants/BookFormat';
import BookFormatIcon from '@/modules/tracking/components/Inputs/BookFormatIcon';

type BookFormatSegmentProps = Omit<SegmentedControlProps, 'data'>;

function BookFormatSegment({ ...props }: BookFormatSegmentProps) {
  const { formats } = useTrackingOptions();

  const enumIntl = useEnumIntl();

  const formatsData = useMemo(() => {
    if (!formats) {
      return [];
    }

    // With format sort by order
    return [...formats]
      .sort((a, b) => {
        const orderA = getBookFormat(a).order;
        const orderB = getBookFormat(b).order;

        if (orderA === undefined) return 1;
        if (orderB === undefined) return -1;

        return orderA - orderB;
      })
      .map((name) => {
        const format = (name as keyof typeof BookFormats) || 'UNKNOWN';

        return {
          label: (
            <Center style={{ gap: 10 }}>
              <BookFormatIcon format={format} size={16} />
              <span>{enumIntl('enums.bookFormats', name)}</span>
            </Center>
          ),
          value: name,
        };
      });
  }, [formats, enumIntl]);

  return <SegmentedControl {...props} data={formatsData} />;
}

export default BookFormatSegment;
