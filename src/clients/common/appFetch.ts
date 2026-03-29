import { getServiceToken } from '@/clients/common/clientToken.ts';
import type { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

/** Types **/

type FieldError = {
  field: string;
  message: string;
};

type ErrorDto = {
  error?: string;
  fieldErrors?: FieldError[];
};

export interface AppException {
  status?: number;
  content: ErrorDto;
}

export interface FetchConfig {
  showClientError?: boolean;
  showNetworkError?: boolean;
}

export interface KyraRequestConfig<D = unknown> extends InternalAxiosRequestConfig<D>, FetchConfig {
}

/** Config callbacks **/

type ErrorCallback = (exception: AppException) => void; // TODO check APPException
type ReauthenticationCallback = () => Promise<void>;

let errorCallback: ErrorCallback | undefined;
let reauthenticationCallback: ReauthenticationCallback | undefined;

export const initErrorCallback = (callback: ErrorCallback): void => {
  errorCallback = callback;
};

export const initReauthenticationCallback = (
  callback: ReauthenticationCallback,
): void => {
  reauthenticationCallback = callback;
};

/** Axios interceptors **/

export const kyraInterceptorRequestOnFulfill = (
  config: KyraRequestConfig,
): KyraRequestConfig => {
  const serviceToken = getServiceToken();

  if (serviceToken) {
    config.headers.Authorization = `Bearer ${serviceToken}`;
  }

  if (config.showNetworkError === undefined) {
    config.showNetworkError = true;
  }

  return config;
};

export const kyraInterceptorResponseOnFulfill = <T>(
  response: AxiosResponse<T>,
): T => {
  return response.data;
};

export const kyraInterceptorResponseOnError = async (error: AxiosError): Promise<never> => {
  const config = error.config as KyraRequestConfig;
  const status = error.response?.status;

  if (status === 401) {

    if (reauthenticationCallback) {
      await reauthenticationCallback();
    }

    throw {
      status,
      content: error.response?.data ?? {
        error: `${error.code}`,
      },
    } satisfies AppException;

  }

  const exception: AppException = {
    status,
    content: error.response?.data ?? {
      error: `${status || 'ERR'} - ${error.code}`,
    },
  };

  if (status && status >= 400 && status < 500) {
    if (config?.showClientError && errorCallback) {
      errorCallback(exception);
    }
  }

  if ((status && status >= 500) || !error.response) {
    if (config?.showNetworkError && errorCallback) {
      errorCallback(exception);
    }
  }

  throw exception;
};