import type {
  BookDraftDto,
  PluginRetrievalParams,
  RetrievalOptionsDto,
  RetrievalTaskDto,
} from '@/clients/catalog/BookRetrievalDtos.ts';
import type {
  BookDto,
  BookHitDto,
  BookInsertParamsDto,
  CatalogOptionsDto,
  CatalogSearchDto,
} from '@/clients/catalog/CatalogDtos.ts';
import {
  type FetchConfig,
  kyraInterceptorRequestOnFulfill,
  kyraInterceptorResponseOnError,
  kyraInterceptorResponseOnFulfill,
  type KyraRequestConfig,
} from '@/clients/common/AppFetch.ts';
import type { PageResultDto } from '@/clients/common/CommonDtos.ts';
import axios, { type AxiosInstance } from 'axios';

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

export const getCatalogOptions = (config: FetchConfig = {}): Promise<CatalogOptionsDto> =>
  kyraCatalogClient.get('/api/v1/catalog/options', config as KyraRequestConfig);

export const getAuthorsAutocomplete = (prefixName = ''): Promise<string[]> =>
  kyraCatalogClient.get('/api/v1/catalog/authors/autocomplete', {
    params: { prefixName: prefixName },
  });

export const getLastPublishedBooks = (page = 0, size = 20, config: FetchConfig = {}): Promise<PageResultDto<BookDto>> =>
  kyraCatalogClient.get('/api/v1/catalog/books/last-published', {
    params: { page, size },
    ...config,
  });

export const searchBooks = (searchFilter: CatalogSearchDto, config: FetchConfig = {}): Promise<PageResultDto<BookHitDto>> =>
  kyraCatalogClient.post('/api/v1/catalog/books/search', searchFilter, config as KyraRequestConfig);

export const getBook = (bookId: string, config = {}): Promise<BookDto> =>
  kyraCatalogClient.get(`/api/v1/catalog/books/${bookId}`, config);

export const addBook = (book: BookInsertParamsDto): Promise<BookDto> =>
  kyraCatalogClient.post('/api/v1/catalog/books', book);

export const updateBook = (bookId: string, book: BookInsertParamsDto): Promise<BookDto> =>
  kyraCatalogClient.put(`/api/v1/catalog/books/${bookId}`, book);


/** Book retrieval controller **/

export const getBookRetrievalOptions = (config: FetchConfig = {}): Promise<RetrievalOptionsDto> =>
  kyraCatalogClient.get('/api/v1/books-retrieval/options', config as KyraRequestConfig);

export const triggerRetrievalTask = (pluginParams: PluginRetrievalParams, config: FetchConfig = {}): Promise<RetrievalTaskDto> =>
  kyraCatalogClient.post('/api/v1/books-retrieval/tasks/trigger-retrieval', pluginParams, config as KyraRequestConfig);

export const cancelRetrievalTask = (taskId: string, config: FetchConfig = {}): Promise<RetrievalTaskDto> =>
  kyraCatalogClient.put(`/api/v1/books-retrieval/tasks/${taskId}/cancel`, null, config as KyraRequestConfig);

export const getActiveRetrievalTasks = (page = 0, size = 100, config: FetchConfig = {}): Promise<PageResultDto<RetrievalTaskDto>> =>
  kyraCatalogClient.get('/api/v1/books-retrieval/active-tasks', {
    params: { page, size },
    ...config,
  });

export const getRecentFinishedRetrievalTasks = (hoursBack = 3, page = 0, size = 20, config: FetchConfig = {}): Promise<PageResultDto<RetrievalTaskDto>> =>
  kyraCatalogClient.get('/api/v1/books-retrieval/recent-finished-tasks', {
    params: { hoursBack, page, size },
    ...config,
  });

export const searchRetrievalTasks = (page = 0, size = 20, config: FetchConfig = {}): Promise<PageResultDto<RetrievalTaskDto>> =>
  kyraCatalogClient.get('/api/v1/books-retrieval/tasks', {
    params: { page, size },
    ...config,
  });

export const retrieveBookByISBN = (isbn: string): Promise<BookDraftDto[]> =>
  kyraCatalogClient.get(`/api/v1/books-retrieval/search/by-isbn/${isbn}`);

export const retrieveBookByTitle = (title: string): Promise<BookDraftDto[]> =>
  kyraCatalogClient.get(`/api/v1/books-retrieval/search/by-title/${title}`);

export const searchBookDrafts = (page = 0, size = 20, config: FetchConfig = {}): Promise<PageResultDto<BookDraftDto>> =>
  kyraCatalogClient.get('/api/v1/books-retrieval/drafts', {
    params: { page, size },
    ...config,
  });

export const completeBookDrafts = (draftIds: string[], config: FetchConfig = {}): Promise<string[]> =>
  kyraCatalogClient.put(`/api/v1/books-retrieval/drafts/complete`, draftIds, config as KyraRequestConfig);

export const discardBookDrafts = (draftIds: string[], config: FetchConfig = {}): Promise<string[]> =>
  kyraCatalogClient.put(`/api/v1/books-retrieval/drafts/discard`, draftIds, config as KyraRequestConfig);