/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface DateRangeQueryDto {
  /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  from?: string;
  /** End date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  to?: string;
}

export interface MoodDto {
  id: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface UserEmotionDto {
  id: string;
  userId: string;
  emotionId: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface UserFeelingDto {
  id: string;
  userId: string;
  feelingId: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface ResponseUserEntriesDto {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "admin" | "user" | "user_premium" | "guest";
  moods: MoodDto[];
  emotions: UserEmotionDto[];
  feelings: UserFeelingDto[];
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: "admin" | "user" | "user_premium" | "guest";
}

export interface CreateMoodDto {
  rating: number;
  /** @format date-time */
  createdAt: string;
}

export interface FindAllMoodQuery {
  /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  from?: string;
  /** End date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  to?: string;
  /** Page number to retrieve (starts from 1) */
  page?: number;
  /**
   * Number of records per page (max 100)
   * @max 100
   */
  pageSize?: number;
  /** Field name to sort by (e.g. "createdAt") */
  sortBy?: string;
  /** Sorting direction: ASC (ascending) or DESC (descending) */
  sortOrder?: "ASC" | "DESC";
}

export interface MoodFindAllDto {
  moods: MoodDto[];
  total: number;
}

export interface UpdateMoodDto {
  rating: number;
}

export interface RegisterUserDto {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
  confirmUrl: string;
}

export interface AuthResponseDto {
  access_token: string;
}

export interface LoginUserDto {
  password: string;
  email: string;
}

export interface RefreshResponseDto {
  access_token: string;
}

export interface UpdatePasswordDto {
  currentPassword: string;
  newPassword: string;
}

export interface PushSubscriptionDto {
  endpoint: string;
  expirationTime?: number;
  /** @example {"p256dh":"string","auth":"string"} */
  keys: object;
}

export interface CreateThoughtDto {
  content: string;
  /**
   * date in ISO format (e.g. 2025-03-22T00:00:00.000Z) and short (e.g. 2025-03-22) formats.
   * @format date-time
   */
  createdAt: string;
}

export interface ThoughtDto {
  content: string;
  /**
   * date in ISO format (e.g. 2025-03-22T00:00:00.000Z) and short (e.g. 2025-03-22) formats.
   * @format date-time
   */
  createdAt: string;
  id: string;
  userId: string;
}

export interface PaginatedQueryDto {
  /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  from?: string;
  /** End date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  to?: string;
  /** Page number to retrieve (starts from 1) */
  page?: number;
  /**
   * Number of records per page (max 100)
   * @max 100
   */
  pageSize?: number;
  /** Field name to sort by (e.g. "createdAt") */
  sortBy?: string;
  /** Sorting direction: ASC (ascending) or DESC (descending) */
  sortOrder?: "ASC" | "DESC";
}

export interface ThoughtListDto {
  thoughts: ThoughtDto[];
  total: number;
}

export interface UpdateThoughtDto {
  content: string;
}

export interface CreateOtpDto {
  email: string;
}

export interface VerifyOtpDto {
  email: string;
  code: string;
  newPassword: string;
}

export interface CreateEmotionDto {
  emotions: string[];
  /** @format date-time */
  createdAt: string;
}

export interface DictionaryDto {
  id: string;
  name: string;
}

export interface EmotionDto {
  id: string;
  userId: string;
  emotionId: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  emotion_dict: DictionaryDto;
}

export interface EmotionFindAllDto {
  emotions: EmotionDto[];
  total: number;
}

export interface FrequentEmotionsQueryDto {
  /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  from?: string;
  /** End date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  to?: string;
  limit?: number;
}

export interface FrequentEmotionDto {
  emotionId: string;
  name: string;
  count: number;
}

export interface CreateFeelingsDto {
  feelings: string[];
  /** @format date-time */
  createdAt: string;
}

export interface FeelingDto {
  id: string;
  userId: string;
  feelingId: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  feeling_dict: DictionaryDto;
}

export interface FeelingFindAllDto {
  feelings: FeelingDto[];
  total: number;
}

export interface BestWorstFeelingsQueryDto {
  /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  from?: string;
  /** End date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
  to?: string;
}

export interface BestWorstFeelingDto {
  Id: string;
  feelingId: string;
  name: string;
  score: number;
  date: string;
}

export interface BestWorstFeelingsDto {
  best?: BestWorstFeelingDto;
  worst?: BestWorstFeelingDto;
}
