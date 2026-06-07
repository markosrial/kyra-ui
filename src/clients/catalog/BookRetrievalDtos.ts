export interface RetrievalOptionsDto {
  pluginSources: string[];
  hardcoverQueryTypes: string[];
}

export interface RetrievalTaskDto {
  id: string;
  status: string;
  params: PluginRetrievalParams;
  totalNewBooks: number;
  totalRetrievedBooks: number;
  createdAt: Date;
  completedAt?: Date;
}

export interface BookDetailsDto {
  id: string;
  isbn: string;
  title: string;
  genres: string[];
  tropes: string[];
  authors: string[];
  published?: Date;
  synopsis: string;
  imageLink?: string;
  numPages?: number;
}

export interface BookDraftDto {
  id: string;
  retrievalTask: string;
  timestamp: Date;
  source: string;
  book: BookDetailsDto;
}

export interface GoogleBooksRetrievalParams {
  title?: string;
  author?: string;
  subjects?: string[];
  isbn?: string;
  language?: string;
}

export interface HardcoverRetrievalParams {
  query: string;
  queryType: string[];
}

export type PluginRetrievalParams =
  | {
      source: 'GOOGLE';
      params: GoogleBooksRetrievalParams;
    }
  | {
      source: 'HARDCOVER';
      params: HardcoverRetrievalParams;
    };
