import image from '@/assets/images/error-404-pana.svg';
import { useSharedI18N } from '@/i18n/hooks/useSharedI18N.ts';
import Routes from '@/modules/app/constants/Routes.ts';
import { Button, Container, Image, SimpleGrid, Text, Title } from '@mantine/core';
import { useNavigate } from 'react-router';
import classes from './NotFoundPage.module.scss';

function NotFoundPage() {

  const navigate = useNavigate();
  const { t } = useSharedI18N();

  return (
    <Container className={classes.root}>
      <SimpleGrid spacing={{ base: 40, sm: 80 }} cols={{ base: 1, xs: 2 }}>
        <Image src={image}  hiddenFrom="xs" alt="Page not found"/>
        <div>
          <Title order={3} pb="md">{t('NotFoundPage.title')}</Title>
          <Text c="dimmed" size="md">{t('NotFoundPage.text')}</Text>
          <Button variant="outline" size="md" mt="xl" className={classes.control} onClick={() => navigate(Routes.main.path)}>
            {t('NotFoundPage.button')}
          </Button>
        </div>
        <Image src={image} visibleFrom="xs" alt="Page not found" />
      </SimpleGrid>
    </Container>
  );

}

export default NotFoundPage;