import type { AppException, FieldError } from '@/clients/common/appFetch';
import { Stack } from '@mantine/core';
import { useMemo } from 'react';

type ErrorContentProps = {
  error: AppException;
};

const ErrorContent = ({ error }: ErrorContentProps) => {
  const { mainError, fieldErrors } = useMemo(() => {
    return {
      mainError: error.content?.error || null,
      fieldErrors: error.content?.fieldErrors || null,
    };
  }, [error]);

  if (!error) {
    return null;
  }

  return (
    <Stack>
      <div>{mainError}</div>
      <div>
        {fieldErrors && (
          <ul className="pl-sm">
            {fieldErrors.map((fieldError: FieldError, index) => (
              <li key={index}>{fieldError.message}</li>
            ))}
          </ul>
        )}
      </div>
    </Stack>
  );
};

export default ErrorContent;
