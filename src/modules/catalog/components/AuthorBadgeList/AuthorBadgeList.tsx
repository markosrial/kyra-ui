import { Badge, type BadgeProps, Group, Tooltip } from '@mantine/core';
import { useMemo } from 'react';


type AuthorBadgeListProps = {
  authors?: string[],
  maxAuthors?: number
} & BadgeProps;

function AuthorBadgeList ({ authors = [], maxAuthors = 0, ...badgeProps }: AuthorBadgeListProps) {
  const { visibleAuthors, moreCounter, moreTooltip } = useMemo(() => {
    if (!authors || authors.length === 0) {
      // Return an empty object
      return {};
    }

    let limit = maxAuthors;
    if (limit === 0) {
      limit = authors.length;
    }

    const visibleAuthors = authors.slice(0, limit);
    const moreCounter = authors.length - limit;
    const hiddenAuthors = authors.slice(limit);

    return {
      visibleAuthors,
      hiddenAuthors,
      moreCounter,
      moreTooltip: hiddenAuthors.join(', '),
    };
  }, [authors, maxAuthors]);

  if (!visibleAuthors) {
    return null;
  }

  return (
    <Group gap={4}>
      {visibleAuthors.map((author, index) => (
        <Badge key={index} {...badgeProps}>
          {author}
        </Badge>
      ))}
      {moreCounter > 0 && (
        <Tooltip label={moreTooltip} multiline maw="30vw" withArrow>
          <Badge {...badgeProps}>+{moreCounter}</Badge>
        </Tooltip>
      )}
    </Group>
  );
};

export default AuthorBadgeList;
