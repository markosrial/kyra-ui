import type {
  BookDraftDto,
  PluginRetrievalParams,
  RetrievalOptionsDto,
  RetrievalTaskDto,
} from '@/clients/catalog/BookRetrievalDtos';
import type {
  BookDto,
  BookHitDto,
  BookInsertParamsDto,
  CatalogOptionsDto,
  CatalogSearchDto,
} from '@/clients/catalog/CatalogDtos';
import {
  type FetchConfig,
  kyraInterceptorRequestOnFulfill,
  kyraInterceptorResponseOnError,
  kyraInterceptorResponseOnFulfill,
  type KyraRequestConfig,
} from '@/clients/common/appFetch';
import type { PageResultDto } from '@/clients/common/CommonDtos';
import axios, { type AxiosInstance } from 'axios';
import type {
  MyTrackersSearchDto,
  TrackerDto,
  TrackerParamsDto,
  TrackerStatsDto,
  TrackerSummaryDto,
  TrackingOptionsDto,
} from '@/clients/catalog/TrackingDtos';

const BACKEND_URL = globalThis.runtimeEnv.KYRA_CATALOG_SERVICE_URL;

/** Kyra Catalog Client config **/

const kyraCatalogClient: AxiosInstance = axios.create({
  baseURL: `${BACKEND_URL}`,
});

kyraCatalogClient.interceptors.request.use(kyraInterceptorRequestOnFulfill);
kyraCatalogClient.interceptors.response.use(kyraInterceptorResponseOnFulfill, kyraInterceptorResponseOnError);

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

export const searchBooks = (
  searchFilter: CatalogSearchDto,
  config: FetchConfig = {},
): Promise<PageResultDto<BookHitDto>> =>
  kyraCatalogClient.post('/api/v1/catalog/books/search', searchFilter, config as KyraRequestConfig);

export const getBook = (bookId: string, config = {}): Promise<BookDto> =>
  kyraCatalogClient.get(`/api/v1/catalog/books/${bookId}`, config);

export const addBook = (book: BookInsertParamsDto): Promise<BookDto> =>
  kyraCatalogClient.post('/api/v1/catalog/books', book);

export const updateBook = (bookId: string, book: BookInsertParamsDto): Promise<BookDto> =>
  kyraCatalogClient.put(`/api/v1/catalog/books/${bookId}`, book);

/** Book retrieval & drafts controller **/

export const getBookRetrievalOptions = (config: FetchConfig = {}): Promise<RetrievalOptionsDto> =>
  kyraCatalogClient.get('/api/v1/books-retrieval/options', config as KyraRequestConfig);

export const triggerRetrievalTask = (
  pluginParams: PluginRetrievalParams,
  config: FetchConfig = {},
): Promise<RetrievalTaskDto> =>
  kyraCatalogClient.post('/api/v1/books-retrieval/tasks/trigger-retrieval', pluginParams, config as KyraRequestConfig);

export const cancelRetrievalTask = (taskId: string, config: FetchConfig = {}): Promise<RetrievalTaskDto> =>
  kyraCatalogClient.put(`/api/v1/books-retrieval/tasks/${taskId}/cancel`, null, config as KyraRequestConfig);

export const getActiveRetrievalTasks = (
  page = 0,
  size = 100,
  config: FetchConfig = {},
): Promise<PageResultDto<RetrievalTaskDto>> =>
  kyraCatalogClient.get('/api/v1/books-retrieval/active-tasks', {
    params: { page, size },
    ...config,
  });

export const getRecentFinishedRetrievalTasks = (
  hoursBack = 3,
  page = 0,
  size = 20,
  config: FetchConfig = {},
): Promise<PageResultDto<RetrievalTaskDto>> =>
  kyraCatalogClient.get('/api/v1/books-retrieval/recent-finished-tasks', {
    params: { hoursBack, page, size },
    ...config,
  });

export const searchRetrievalTasks = (
  page = 0,
  size = 20,
  config: FetchConfig = {},
): Promise<PageResultDto<RetrievalTaskDto>> =>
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

/** Tracking controller **/

export const getTrackingOptions = (config: FetchConfig = {}): Promise<TrackingOptionsDto> =>
  kyraCatalogClient.get('/api/v1/tracking/options', config as KyraRequestConfig);

export const addMyBookTracker = (tracker: TrackerParamsDto): Promise<TrackerDto> =>
  kyraCatalogClient.post('/api/v1/tracking/my-trackers', tracker);

export const updateMyBookTracker = (trackerId: number, tracker: TrackerParamsDto): Promise<TrackerDto> =>
  kyraCatalogClient.put(`/api/v1/tracking/my-trackers/${trackerId}`, tracker);

export const discardMyBookTracker = (trackerId: number): Promise<void> =>
  kyraCatalogClient.delete(`/api/v1/tracking/my-trackers/${trackerId}`);

export const getMyBookTracker = (trackerId: number): Promise<TrackerDto> =>
  kyraCatalogClient.get(`/api/v1/tracking/my-trackers/${trackerId}`);

export const getMyTrackerByBook = (bookId: string, config: FetchConfig = {}): Promise<TrackerDto> =>
  kyraCatalogClient.get(`/api/v1/tracking/my-trackers/by-book/${bookId}`, config as KyraRequestConfig);

export const getMyTrackerStatusByBook = (bookId: string, config: FetchConfig = {}): Promise<string> =>
  kyraCatalogClient.get(`/api/v1/tracking/my-trackers/by-book/${bookId}/status`, config as KyraRequestConfig);

export const searchMyBookTrackers = (search: MyTrackersSearchDto): Promise<PageResultDto<TrackerSummaryDto>> =>
  kyraCatalogClient.post('/api/v1/tracking/my-trackers/search', search);

export const getMyTrackersStats = (monthsBack: number = 12, config: FetchConfig = {}): Promise<TrackerStatsDto> =>
  kyraCatalogClient.get('/api/v1/tracking/my-trackers/stats', {
    params: { monthsBack },
    ...config,
  });
