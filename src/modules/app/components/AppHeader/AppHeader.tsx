import { getHelloWorld } from '@/clients/catalog/catalogService.ts';
import AuthUserMenu from '@/modules/auth/components/AuthUserMenu/AuthUserMenu.tsx';
import kyraLogo from '@assets/logo/kyra-logo.svg';
import { Burger, Button, Container, Group, Image, Text } from '@mantine/core';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import classes from './AppHeader.module.scss';

interface AppHeaderProps {
  opened: boolean,
  toggle: () => void
}

function AppHeader({ opened, toggle }: AppHeaderProps) {

  const navigate = useNavigate();

  useEffect(() => {
    void getHelloWorld({showNetworkError: true}).then(console.log).catch(console.error);
  }, [])

  return (
    <div className={classes.header}>
      <Container size="md">
        <Group justify="space-between">
          <Group gap={4}>
            <Burger opened={opened} onClick={toggle} hiddenFrom={!opened ? 'md' : undefined} size="sm" />
            <Image src={kyraLogo} alt="KYRA logo" h={24} w={24} onClick={() => navigate('/')} />
            <Text size="lg" fw={700} c="bookish.9">KYRA</Text>
          </Group>
          <Group justify="space-between">
            <Group gap={6} visibleFrom="md">
              <Button variant="subtle" onClick={() => navigate('/nav/aa')}>Nav AA</Button>
              <Button variant="subtle" onClick={() => navigate('/nav/bb')}>Nav BB</Button>
            </Group>
          </Group>
          <AuthUserMenu />
        </Group>
      </Container>
    </div>
  );

}

export default AppHeader;