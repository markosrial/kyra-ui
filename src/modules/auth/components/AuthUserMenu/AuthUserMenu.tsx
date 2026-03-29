import { useCommonI18N } from '@/i18n/hooks/useCommonI18N.ts';
import useAuthUser from '@/modules/auth/store/useAuthUser.ts';
import { Avatar, Group, Menu, UnstyledButton } from '@mantine/core';
import { IconChevronDown, IconLogout } from '@tabler/icons-react';
import { useAuth } from 'react-oidc-context';

import classes from './AuthUserMenu.module.scss';

function AuthUserMenu() {

  const auth = useAuth();
  const user = useAuthUser((state) => state.authUser);
  const { t } = useCommonI18N();

  if (!user?.name) {
    return <div />;
  }

  return (
    <Menu
      width={260}
      position="bottom-end"
      transitionProps={{ transition: 'pop-top-right' }}
      withinPortal
    >
      <Menu.Target>
        <UnstyledButton>
          <Group gap={7}>
            <Avatar name={user.name} radius="xl" size={28} />
            <IconChevronDown size={12} stroke={1.5} />
          </Group>
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown className={classes.root}>
        <Menu.Label>{t('labels.options')}</Menu.Label>
        <Menu.Item className={classes.item} leftSection={<IconLogout size={16} stroke={1.5} />}
                   onClick={() => void auth.signoutRedirect()}>
          {t('actions.logout')}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export default AuthUserMenu;