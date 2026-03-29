import type { ReactNode } from 'react';
import classes from './BaseLayout.module.scss';
import clsx from 'clsx';

interface BaseLayoutRootProps {
  children: ReactNode;
  className?: string;
}

interface BaseLayoutSectionProps {
  children: ReactNode;
  className?: string;
}

interface BaseLayoutMainProps extends BaseLayoutSectionProps {
  scrollable?: boolean;
}

function BaseLayoutRoot({ children, className }: BaseLayoutRootProps) {
  return <div className={clsx(classes.root, className)}>{children}</div>;
}

function BaseLayoutHeader({ children, className }: BaseLayoutSectionProps) {
  return <div className={clsx(classes.header, className)}>{children}</div>;
}

function BaseLayoutMain({
  children,
  className,
}: BaseLayoutMainProps) {
  return (
    <div
      className={clsx(
        classes.content,
        className
      )}
    >
      {children}
    </div>
  );
}

function BaseLayoutFooter({ children, className }: BaseLayoutSectionProps) {
  return <div className={clsx(classes.footer, className)}>{children}</div>;
}

type BaseLayoutComponent = typeof BaseLayoutRoot & {
  Header: typeof BaseLayoutHeader;
  Main: typeof BaseLayoutMain;
  Footer: typeof BaseLayoutFooter;
};

const BaseLayout = BaseLayoutRoot as BaseLayoutComponent;

BaseLayout.Header = BaseLayoutHeader;
BaseLayout.Main = BaseLayoutMain;
BaseLayout.Footer = BaseLayoutFooter;

export default BaseLayout;