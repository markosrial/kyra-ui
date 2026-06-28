import { IconBook, IconDeviceTablet, IconDeviceUnknown, IconHeadphones, type IconProps } from '@tabler/icons-react';
import type { ForwardRefExoticComponent } from 'react';

export type BookFormat = 'EBOOK' | 'PRINTED' | 'AUDIOBOOK' | 'UNKNOWN';

interface BookFormatProps {
  icon: ForwardRefExoticComponent<IconProps>;
  order: number;
}

export const BookFormats = {
  EBOOK: {
    icon: IconDeviceTablet,
    order: 1,
  },
  PRINTED: {
    icon: IconBook,
    order: 2,
  },
  AUDIOBOOK: {
    icon: IconHeadphones,
    order: 3,
  },
  UNKNOWN: {
    icon: IconDeviceUnknown,
    order: 999,
  },
} as const satisfies Record<BookFormat, BookFormatProps>;

export const getBookFormat = (format: string) => {
  return BookFormats[format as keyof typeof BookFormats] ?? BookFormats.UNKNOWN;
};
