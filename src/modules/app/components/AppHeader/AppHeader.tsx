import { useAppI18N } from '@/i18n/hooks/useAppI18N';
import Routes from '@/modules/app/constants/Routes';
import AuthUserMenu from '@/modules/auth/components/AuthUserMenu/AuthUserMenu';
import kyraLogo from '@assets/logo/kyra-logo.svg';
import {
  Burger,
  Button,
  Container,
  Divider,
  Group,
  HoverCard,
  Image,
  SimpleGrid,
  Text,
  ThemeIcon,
  UnstyledButton,
} from '@mantine/core';
import { IconChevronDown, IconFileStack, IconSubtask } from '@tabler/icons-react';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import classes from './AppHeader.module.scss';
import useUserHasRole from '@/modules/auth/hooks/useUserHasRole';
import { UserRoles } from '@/clients/keycloak/RoleEnum';

interface AppHeaderProps {
  opened: boolean;
  toggle: () => void;
}

function AppHeader({ opened, toggle }: AppHeaderProps) {
  const manageDiary = useUserHasRole(UserRoles.MANAGE_MY_TRACKERS);
  const readRetrievalTasks = useUserHasRole(UserRoles.READ_RETRIEVAL_TASKS);
  const readBookDrafts = useUserHasRole(UserRoles.READ_BOOK_DRAFTS);

  const navigate = useNavigate();
  const { t } = useAppI18N();

  const features = useMemo(() => {
    return [
      {
        icon: IconSubtask,
        path: Routes.bookRetrieval.path,
        title: t('routes.bookRetrieval'),
        description: t('routes.bookRetrieval.description'),
      },
      {
        icon: IconFileStack,
        path: Routes.bookDrafts.path,
        title: t('routes.bookDrafts'),
        description: t('routes.bookDrafts.description'),
      },
    ];
  }, [t]);

  return (
    <div className={classes.header}>
      <Container size="md">
        <Group justify="space-between">
          <Group gap={4}>
            <Burger opened={opened} onClick={toggle} hiddenFrom={!opened ? 'md' : undefined} size="sm" />
            <Image src={kyraLogo} alt="KYRA logo" h={24} w={24} onClick={() => navigate('/')} />
            <Text size="lg" fw={700} c="bookish.9">
              KYRA
            </Text>
          </Group>
          <Group justify="space-between">
            <Group gap={6} visibleFrom="md">
              <Button variant="subtle" onClick={() => navigate(Routes.catalog.path)}>
                {t('routes.catalog')}
              </Button>
              {manageDiary && (
                <Button variant="subtle" onClick={() => navigate(Routes.diary.path)}>
                  {t('routes.trackersDiary')}
                </Button>
              )}
              {(readRetrievalTasks || readBookDrafts) && (
                <HoverCard width={600} position="bottom" radius="md" shadow="md" withinPortal>
                  <HoverCard.Target>
                    <Button variant="subtle" rightSection={<IconChevronDown size={16} />}>
                      {t('routes.features')}
                    </Button>
                  </HoverCard.Target>

                  <HoverCard.Dropdown pb="md">
                    <Group px="md">
                      <Text fw="500">{t('routes.features')}</Text>
                    </Group>

                    <Divider my="sm" />

                    <SimpleGrid cols={2} spacing="md">
                      {features.map((item) => (
                        <UnstyledButton key={item.title} onClick={() => navigate(item.path)}>
                          <Group wrap="nowrap" align="flex-start">
                            <ThemeIcon size={34} variant="default" radius="md">
                              <item.icon size={22} />
                            </ThemeIcon>
                            <div>
                              <Text size="sm" fw="500">
                                {item.title}
                              </Text>
                              <Text size="xs" c="dimmed">
                                {item.description}
                              </Text>
                            </div>
                          </Group>
                        </UnstyledButton>
                      ))}
                    </SimpleGrid>
                  </HoverCard.Dropdown>
                </HoverCard>
              )}
            </Group>
          </Group>
          <AuthUserMenu />
        </Group>
      </Container>
    </div>
  );
}

export default AppHeader;
