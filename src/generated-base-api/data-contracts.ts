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

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
  role: "admin" | "user" | "user_premium" | "guest";
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: "admin" | "user" | "user_premium" | "guest";
}

export interface CreateMoodDto {
  rating: number;
}

export interface MoodDto {
  id: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface PaginatedQueryDto {
  /** Page number to retrieve (starts from 1) */
  page?: number;
  /**
   * Number of records per page (max 50)
   * @max 50
   */
  pageSize?: number;
  /** Field name to sort by (e.g. "createdAt") */
  sortBy?: string;
  /** Sorting direction: ASC (ascending) or DESC (descending) */
  sortOrder?: "ASC" | "DESC";
  /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) and short (e.g. 2025-03-22) formats. */
  from?: string;
  /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) and short (e.g. 2025-03-22) formats. */
  to?: string;
}

export interface MoodFindAllDto {
  moods: MoodDto[];
  total: number;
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

export interface CreateThoughtDto {
  title: string;
  content: string;
  /**
   * date in ISO format (e.g. 2025-03-22T00:00:00.000Z) and short (e.g. 2025-03-22) formats.
   * @format date-time
   */
  appearedAt: string;
}

export interface ThoughtDto {
  title: string;
  content: string;
  /**
   * date in ISO format (e.g. 2025-03-22T00:00:00.000Z) and short (e.g. 2025-03-22) formats.
   * @format date-time
   */
  appearedAt: string;
  id: string;
  userId: string;
}

export interface ThoughtListDto {
  thoughts: ThoughtDto[];
  total: number;
}

export interface UpdateThoughtDto {
  title?: string;
  content?: string;
  /**
   * date in ISO format (e.g. 2025-03-22T00:00:00.000Z) and short (e.g. 2025-03-22) formats.
   * @format date-time
   */
  appearedAt?: string;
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

export interface CreateFeelingsDto {
  feelings: string[];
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
