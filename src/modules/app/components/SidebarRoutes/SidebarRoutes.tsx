import { useAppI18N } from '@/i18n/hooks/useAppI18N.ts';
import useVisibleRoutes from '@/modules/app/hooks/useVisibleRoutes.ts';
import { NavLink } from '@mantine/core';
import { useNavigate } from 'react-router';

import classes from './SidebarRoutes.module.scss';

interface SidebarRoutesProps {
  closeSidebar: () => void;
}

function SidebarRoutes({ closeSidebar }: SidebarRoutesProps) {

  const navigate = useNavigate();
  const visibleRoutes = useVisibleRoutes();
  const { t } = useAppI18N();

  return (<>
    {visibleRoutes.map((route) => (
      <NavLink key={route.key}
               className={classes.nav}
               label={t(`routes.${route.key}`, `${route.key}`)}
               onClick={() => {
                 navigate(route.path);
                 closeSidebar();
               }} />
    ))}
  </>);

}

export default SidebarRoutes;