import type { PageRequest } from '@/clients/common/CommonDtos';

export interface BookReactionDto {
  name: string;
  emoji: string;
}

export interface TrackingOptionsDto {
  formats: string[];
  reactions: BookReactionDto[];
  statuses: string[];
}

export interface CharacterRelationshipDto {
  characterA: string;
  characterB: string;
}

export interface CriteriaRatingsDto {
  love?: number;
  plot?: number;
  ending?: number;
}

export interface MyTrackersSearchDto {
  status: string;
  pageRequest?: PageRequest;
}

export interface TrackerDto {
  id: number;
  bookId: string;
  bookTitle: string;
  format: string;
  status: string;
  rating?: number;
  criteriaRatings?: CriteriaRatingsDto;
  reaction?: string;
  favouriteCharacter?: string;
  favouriteShip?: CharacterRelationshipDto;
  favouriteChapters?: string[];
  startDate?: Date;
  finishDate?: Date;
  dropDate?: Date;
  history?: TrackerStatusEventDto[];
  created: Date;
  modified: Date;
}

export interface TrackerParamsDto {
  bookId: string;
  bookTitle: string;
  format: string;
  status: string;
  rating?: number;
  criteriaRatings?: CriteriaRatingsDto;
  reaction?: string;
  favouriteCharacter?: string;
  favouriteShip?: CharacterRelationshipDto;
  favouriteChapters?: string[];
  startDate?: Date;
  finishDate?: Date;
  dropDate?: Date;
}

export interface TrackerSummaryDto {
  id?: number;
  bookId: string;
  bookTitle: string;
  format: string;
  status: string;
  rating?: number;
  startDate?: Date;
  finishDate?: Date;
  dropDate?: Date;
}

export interface TrackerStatusEventDto {
  status: string;
  date: Date;
  sequence: number;
}

export interface TrackerStatsDto {
  statuses: Record<string, number>;
  authors: Record<string, number>;
  genres: Record<string, number>;
  tropes: Record<string, number>;
  fromDate: Date;
}