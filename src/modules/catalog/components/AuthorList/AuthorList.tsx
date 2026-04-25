import { useCommonI18N } from '@/i18n/hooks/useCommonI18N.ts';
import { Text, type TextProps, Tooltip } from '@mantine/core';
import { useMemo } from 'react';

import classes from './AuthorList.module.scss';

type AuthorListProps = {
  prefix?: string,
  authors?: string[],
  maxAuthors?: number
} & TextProps;

function AuthorList({ prefix, authors = [], maxAuthors = 0, ...textProps }: AuthorListProps) {

  const { t } = useCommonI18N();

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
    <Text {...textProps}>
      {prefix} {visibleAuthors.join(' · ')}

      {moreCounter > 0 && (
        <>
          {' · '}
          <Tooltip label={moreTooltip} multiline maw="30vw" withArrow>
            <span className={classes.tooltipText}>
              +{moreCounter} {t('labels.more')}
            </span>
          </Tooltip>
        </>
      )}
    </Text>
  );
};

export default AuthorList;
