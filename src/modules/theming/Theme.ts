import {
  Button,
  createTheme,
  type MantineColorsTuple,
  Notification,
  ScrollArea,
} from '@mantine/core';

const bookishColor: MantineColorsTuple = [
  '#f5f3ef',
  '#f7f1e8',
  '#efe8dc',
  '#dfd2bd',
  '#cdba99',
  '#bea47a',
  '#b59766',
  '#9b7e4a',
  '#8a6f3f',
  '#795f31'
];

const wineColor: MantineColorsTuple = [
  '#ffeeee',
  '#f4dbdb',
  '#e5b4b4',
  '#d78b8b',
  '#cb6868',
  '#c45251',
  '#c24746',
  '#ab3837',
  '#8f2d2d',
  '#872628'
];

export const Theme = createTheme({
  colors: {
    bookish: bookishColor,
    wine: wineColor,
  },
  primaryColor: 'bookish',
  fontFamily: '"Geist Variable", system-ui, Arial',
  components: {
    Button: Button.extend({
      defaultProps: {
        radius: 'xl',
      },
    }),
    ScrollArea: ScrollArea.extend({
      defaultProps: {
        scrollbarSize: 7
      }
    }),
    Notification: Notification.extend({
      defaultProps: {
        radius: 'md',
        bg: "white",
        withBorder: true
      }
    })
  },
});