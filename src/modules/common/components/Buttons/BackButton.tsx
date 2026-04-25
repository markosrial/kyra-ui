import { useCommonI18N } from '@/i18n/hooks/useCommonI18N.ts';
import { useNavigate } from 'react-router';
import { Button, type ButtonProps } from '@mantine/core';

const BackButton = (props: ButtonProps) => {

  const navigate = useNavigate();
  const canGoBack = window.history.length > 2;
  const {t} = useCommonI18N();

  if (!canGoBack) {
    return null;
  }

  return (
    <Button onClick={() => navigate(-1)} {...props}>
      {t('actions.goBack')}
    </Button>
  );

};

export default BackButton;
