import axios, { type AxiosInstance } from 'axios';
import {
  type FetchConfig,
  kyraInterceptorRequestOnFulfill,
  kyraInterceptorResponseOnError,
  kyraInterceptorResponseOnFulfill,
  type KyraRequestConfig,
} from '../common/appFetch.ts';

const BACKEND_URL = globalThis.runtimeEnv.KYRA_CATALOG_SERVICE_URL;

/** Kyra Catalog Client config **/

const kyraCatalogClient: AxiosInstance = axios.create({
  baseURL: `${BACKEND_URL}`,
});

kyraCatalogClient.interceptors.request.use(kyraInterceptorRequestOnFulfill);
kyraCatalogClient.interceptors.response.use(
  kyraInterceptorResponseOnFulfill,
  kyraInterceptorResponseOnError,
);

/** Catalog controller **/

export const getHelloWorld = (config: FetchConfig = {}) =>
  kyraCatalogClient.get('/api/v1/catalog/hello-world', config as KyraRequestConfig);