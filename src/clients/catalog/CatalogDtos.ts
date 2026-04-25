import type { PageRequest } from '@/clients/common/CommonDtos.ts';

export interface CatalogOptionsDto {
  genres: string[]
  tropes: string[]
}

export interface  CatalogSearchDto {
  keywords: string,
  authors?: string[],
  genres?: string[],
  tropes?: string[],
  fromDate?: Date | null;
  toDate?: Date | null;
  pageRequest: PageRequest
}

export interface BookDto {
  id: string,
  isbn: string,
  title: string,
  genres: string[],
  tropes: string[],
  authors: string[],
  published: Date,
  synopsis: string,
  imageLink?: string
  numPages: number,
}

export interface BookHighlightDto {
  title?: string,
  synopsis?: string
}

export interface BookHitDto extends BookDto {
  highlights: BookHighlightDto,
}

export interface BookInsertParamsDto {
  isbn: string,
  title: string,
  genres: string[],
  tropes: string[],
  authors: string[],
  published: Date,
  synopsis: string,
  imageLink?: string
  numPages: number,
}