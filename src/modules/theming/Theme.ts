import { Button, createTheme, type MantineColorsTuple, ScrollArea } from '@mantine/core';

const bookishColor: MantineColorsTuple = [
  '#f5f3ef',
  '#f7f1e8',
  '#efe8dc',
  '#dfd2bd',
  '#cdba99',
  '#bea47a',
  '#b59766',
  '#b1905a',
  '#9b7d4a',
  '#8a6f3f'
];

export const Theme = createTheme({
  colors: {
    bookish: bookishColor,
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
    })
  },
});