// import { Badge, Button, Card, Group, Image, Stack, Text } from '@mantine/core';
// import React from 'react';
// import { IconCalendar, IconBookUpload } from '@tabler/icons-react';
//
// import classes from './BookCard.module.scss';
//
// const BookCard = ({ book, source, onLoad }) => {
//   return (
//     <Card shadow="sm" padding="md" radius="md" h="100%" withBorder>
//       <Card.Section>
//         <Group classNames={classes} justify="flex-end">
//           <Badge color="brown" radius="xs">Fuente: {source}</Badge>
//         </Group>
//         <Image
//           src={book.imageLink || 'https://placehold.co/200x300?text=No+cover'}
//           height={300}
//           alt={book.title}
//           fallbackSrc="https://placehold.co/200x300?text=Cover+error"
//         />
//       </Card.Section>
//       <Stack h="100%" mt="md" mb="xs" justify="space-between">
//         <Stack>
//           <Text fw={500} size="md" mt="md" lineClamp={3}>
//             {book.title}
//           </Text>
//           <Group gap="xs">
//             {book.authors.map((author) => (
//               <Badge key={author} variant="light">
//                 {author}
//               </Badge>
//             ))}
//           </Group>
//           <Text size="sm" c="dimmed">
//             ISBN: {book.isbn || '-'}
//           </Text>
//           <Group gap="xs">
//             <IconCalendar />
//             <Text size="sm">{new Date(book.published).toLocaleDateString()}</Text>
//           </Group>
//         </Stack>
//         <Group gap="xs" justify="flex-end">
//           <Button leftSection={<IconBookUpload />} onClick={() => onLoad(book)}>
//             Load
//           </Button>
//         </Group>
//       </Stack>
//     </Card>
//   );
// };
//
// export default BookCard;