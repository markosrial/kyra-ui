import { type BookFormat, BookFormats } from '@/modules/tracking/constants/BookFormat';
import { IconDeviceUnknown } from '@tabler/icons-react';
import { useMemo } from 'react';

type BookFormatIconProps = {
  format: BookFormat | null;
  size?: number;
  color?: string;
};

function BookFormatIcon({ format, size = 20, color }: BookFormatIconProps) {
  const Icon = useMemo(() => {
    if (!format) {
      return IconDeviceUnknown;
    }
    return BookFormats[format].icon;
  }, [format]);

  return <Icon size={size} color={color} />;
}

export default BookFormatIcon;
