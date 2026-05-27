// import React from 'react';
// import { Button, Checkbox, Group, Image, Stack, Table, Text, Tooltip } from '@mantine/core';
// import AuthorBadgeList from '@/modules/catalog/components/AuthorBadgeList/AuthorBadgeList';
//
// const BookDraftRow = ({ draft, selected, expanded, onToggleCheck, onToggleExpand }) => {
//   return (
//     <>
//       <Table.Tr>
//         <Table.Td>
//           <Checkbox checked={selected} onChange={onToggleCheck} />
//         </Table.Td>
//         <Table.Td>
//           <Tooltip label={<Image src={draft.book?.imageLink} w="20dvw" h="40dvh" />}>
//             <Image src={draft.book?.imageLink} w="40" h="auto" fit="scale-down" />
//           </Tooltip>
//         </Table.Td>
//
//         <Table.Td>
//           <Stack gap="xs">
//             <Text>{draft.book?.title}</Text>
//             <AuthorBadgeList authors={draft.book?.authors} maxAuthors={3} />
//           </Stack>
//         </Table.Td>
//         <Table.Td>{draft.book?.isbn}</Table.Td>
//         <Table.Td>
//           <Button variant="subtle" size="xs" onClick={onToggleExpand}>
//             {expanded ? 'Less' : 'More'}
//           </Button>
//         </Table.Td>
//       </Table.Tr>
//       {expanded && (
//         <Table.Tr>
//           <Table.Td colSpan={5}>
//             <Group>
//               <Text size="sm">Publication Date: {draft.book?.published}</Text>
//               <Text size="sm" lineClamp={3}>
//                 Synopsis: {draft.book?.synopsis}
//               </Text>
//               <Text size="sm">Task ID: {draft.retrievalTask}</Text>
//               <Text size="sm">At: {new Date(draft.timestamp).toLocaleString()}</Text>
//               <Text size="sm">Source: {draft.source}</Text>
//             </Group>
//           </Table.Td>
//         </Table.Tr>
//       )}
//     </>
//   );
// };
//
// export default BookDraftRow;
