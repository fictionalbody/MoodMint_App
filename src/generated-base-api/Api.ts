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

import {
  AiResponseDto,
  AuthResponseDto,
  BestWorstFeelingsDto,
  CreateEmotionDto,
  CreateFeelingsDto,
  CreateMoodDto,
  CreateOnboardingActivationDto,
  CreateOtpDto,
  CreateThoughtDto,
  DictionaryDto,
  EmotionDto,
  EmotionFindAllDto,
  FeelingDto,
  FeelingFindAllDto,
  FrequentEmotionDto,
  GenerateOnboardingFeedbackDto,
  LoginUserDto,
  ManageSubscriptionResponseDto,
  MoodDto,
  MoodFindAllDto,
  OnboardingActivationResponseDto,
  PushSubscriptionDto,
  RefreshResponseDto,
  RegisterUserDto,
  ResponseUserEntriesDto,
  SubscriberDto,
  ThoughtDto,
  ThoughtListDto,
  UpdateMoodDto,
  UpdatePasswordDto,
  UpdateThoughtDto,
  UpdateUserDto,
  VerifyOtpDto,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Api<
  SecurityDataType = unknown,
> extends HttpClient<SecurityDataType> {
  /**
   * No description
   *
   * @tags Users
   * @name GetUserWithEntitiesByPeriod
   * @request GET:/api/v1.0/users/{id}/entries
   * @secure
   */
  getUserWithEntitiesByPeriod = (
    id: string,
    query?: {
      /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
      from?: string;
      /** End date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
      to?: string;
    },
    params: RequestParams = {},
  ) =>
    this.request<ResponseUserEntriesDto, any>({
      path: `/api/v1.0/users/${id}/entries`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Users
   * @name GetUserById
   * @request GET:/api/v1.0/users/{id}
   * @secure
   */
  getUserById = (id: string, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/users/${id}`,
      method: "GET",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags Users
   * @name UpdUserById
   * @request PATCH:/api/v1.0/users/{id}
   * @secure
   */
  updUserById = (id: string, data: UpdateUserDto, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/users/${id}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags Moods
   * @name CreateMood
   * @request POST:/api/v1.0/moods
   * @secure
   */
  createMood = (data: CreateMoodDto, params: RequestParams = {}) =>
    this.request<MoodDto, any>({
      path: `/api/v1.0/moods`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Moods
   * @name GetAllMoods
   * @request GET:/api/v1.0/moods
   * @secure
   */
  getAllMoods = (
    query?: {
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
    },
    params: RequestParams = {},
  ) =>
    this.request<MoodFindAllDto, any>({
      path: `/api/v1.0/moods`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Moods
   * @name GetMoodById
   * @request GET:/api/v1.0/moods/{id}
   * @secure
   */
  getMoodById = (id: string, params: RequestParams = {}) =>
    this.request<MoodDto, any>({
      path: `/api/v1.0/moods/${id}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Moods
   * @name UpdMoodById
   * @request PATCH:/api/v1.0/moods/{id}
   * @secure
   */
  updMoodById = (id: string, data: UpdateMoodDto, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/moods/${id}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags Subscribers
   * @name SubscribersControllerHandleWebhook
   * @request POST:/api/v1.0/subscribers/webhook
   */
  subscribersControllerHandleWebhook = (params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/subscribers/webhook`,
      method: "POST",
      ...params,
    });
  /**
   * No description
   *
   * @tags Subscribers
   * @name GetMySubscription
   * @request GET:/api/v1.0/subscribers/me
   * @secure
   */
  getMySubscription = (params: RequestParams = {}) =>
    this.request<SubscriberDto, any>({
      path: `/api/v1.0/subscribers/me`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Subscribers
   * @name ManageSubscription
   * @request POST:/api/v1.0/subscribers/manage
   * @secure
   */
  manageSubscription = (params: RequestParams = {}) =>
    this.request<ManageSubscriptionResponseDto, any>({
      path: `/api/v1.0/subscribers/manage`,
      method: "POST",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Onboarding Activations
   * @name CreateOnboardingActivation
   * @request POST:/api/v1.0/onboarding-activations
   */
  createOnboardingActivation = (
    data: CreateOnboardingActivationDto,
    params: RequestParams = {},
  ) =>
    this.request<OnboardingActivationResponseDto, any>({
      path: `/api/v1.0/onboarding-activations`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Onboarding Activations
   * @name GetOnboardingActivationStatus
   * @request GET:/api/v1.0/onboarding-activations/{id}
   */
  getOnboardingActivationStatus = (id: string, params: RequestParams = {}) =>
    this.request<OnboardingActivationResponseDto, any>({
      path: `/api/v1.0/onboarding-activations/${id}`,
      method: "GET",
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Onboarding Activations
   * @name CreateOnboardingActivationAuthSession
   * @request POST:/api/v1.0/onboarding-activations/{id}/auth-session
   */
  createOnboardingActivationAuthSession = (
    id: string,
    params: RequestParams = {},
  ) =>
    this.request<AuthResponseDto, any>({
      path: `/api/v1.0/onboarding-activations/${id}/auth-session`,
      method: "POST",
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Auth
   * @name Register
   * @request POST:/api/v1.0/auth/register
   */
  register = (data: RegisterUserDto, params: RequestParams = {}) =>
    this.request<AuthResponseDto, any>({
      path: `/api/v1.0/auth/register`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Auth
   * @name Login
   * @request POST:/api/v1.0/auth/login
   */
  login = (data: LoginUserDto, params: RequestParams = {}) =>
    this.request<AuthResponseDto, any>({
      path: `/api/v1.0/auth/login`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Auth
   * @name RefreshToken
   * @request POST:/api/v1.0/auth/refresh
   */
  refreshToken = (params: RequestParams = {}) =>
    this.request<RefreshResponseDto, any>({
      path: `/api/v1.0/auth/refresh`,
      method: "POST",
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Auth
   * @name Logout
   * @request POST:/api/v1.0/auth/logout
   */
  logout = (params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/auth/logout`,
      method: "POST",
      ...params,
    });
  /**
   * No description
   *
   * @tags Auth
   * @name VerifyEmail
   * @request POST:/api/v1.0/auth/verify-email
   */
  verifyEmail = (
    data: {
      token?: string;
    },
    params: RequestParams = {},
  ) =>
    this.request<AuthResponseDto, any>({
      path: `/api/v1.0/auth/verify-email`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Auth
   * @name UpdatePassword
   * @request PATCH:/api/v1.0/auth/update-password
   * @secure
   */
  updatePassword = (data: UpdatePasswordDto, params: RequestParams = {}) =>
    this.request<AuthResponseDto, any>({
      path: `/api/v1.0/auth/update-password`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * @description Stores the frontend redirect URI in a secure cookie and initiates Google OAuth login flow.
   *
   * @tags OAuth
   * @name OAuthControllerGoogleInit
   * @summary Initialize Google OAuth
   * @request GET:/api/v1.0/auth/oauth/google/init
   */
  oAuthControllerGoogleInit = (
    query: {
      redirect_uri: string;
    },
    params: RequestParams = {},
  ) =>
    this.request<any, void>({
      path: `/api/v1.0/auth/oauth/google/init`,
      method: "GET",
      query: query,
      ...params,
    });
  /**
   * @description Intermediate endpoint that triggers the Google OAuth authentication flow using Passport strategy.
   *
   * @tags OAuth
   * @name OAuthControllerGoogleLogin
   * @summary Redirect to Google OAuth
   * @request GET:/api/v1.0/auth/oauth/google
   */
  oAuthControllerGoogleLogin = (params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/auth/oauth/google`,
      method: "GET",
      ...params,
    });
  /**
   * @description Handles the OAuth callback from Google, issues access and refresh tokens, stores refresh token in a cookie, and redirects the user back to the frontend.
   *
   * @tags OAuth
   * @name OAuthControllerGoogleCallback
   * @summary Google OAuth Callback
   * @request GET:/api/v1.0/auth/oauth/google/callback
   */
  oAuthControllerGoogleCallback = (params: RequestParams = {}) =>
    this.request<any, void>({
      path: `/api/v1.0/auth/oauth/google/callback`,
      method: "GET",
      ...params,
    });
  /**
   * No description
   *
   * @tags Push
   * @name PushSubscribe
   * @request POST:/api/v1.0/notification/push/subscribe
   */
  pushSubscribe = (data: PushSubscriptionDto, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/notification/push/subscribe`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags Push
   * @name PushControllerTestPush
   * @request POST:/api/v1.0/notification/push/test
   * @secure
   */
  pushControllerTestPush = (params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/notification/push/test`,
      method: "POST",
      secure: true,
      ...params,
    });
  /**
   * No description
   *
   * @tags Thoughts
   * @name CreateThought
   * @request POST:/api/v1.0/thoughts
   * @secure
   */
  createThought = (data: CreateThoughtDto, params: RequestParams = {}) =>
    this.request<ThoughtDto, any>({
      path: `/api/v1.0/thoughts`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Thoughts
   * @name GetAllThoughts
   * @request GET:/api/v1.0/thoughts
   * @secure
   */
  getAllThoughts = (
    query?: {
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
    },
    params: RequestParams = {},
  ) =>
    this.request<ThoughtListDto, any>({
      path: `/api/v1.0/thoughts`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Thoughts
   * @name UpdThought
   * @request PATCH:/api/v1.0/thoughts/{id}
   * @secure
   */
  updThought = (
    id: string,
    data: UpdateThoughtDto,
    params: RequestParams = {},
  ) =>
    this.request<ThoughtDto, any>({
      path: `/api/v1.0/thoughts/${id}`,
      method: "PATCH",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Thoughts
   * @name GetThoughtById
   * @request GET:/api/v1.0/thoughts/{id}
   * @secure
   */
  getThoughtById = (id: string, params: RequestParams = {}) =>
    this.request<ThoughtDto, any>({
      path: `/api/v1.0/thoughts/${id}`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Otp
   * @name CreateOtp
   * @request POST:/api/v1.0/auth/otp
   */
  createOtp = (data: CreateOtpDto, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/auth/otp`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags Otp
   * @name ResetPassword
   * @request POST:/api/v1.0/auth/otp/reset-password
   */
  resetPassword = (data: VerifyOtpDto, params: RequestParams = {}) =>
    this.request<void, any>({
      path: `/api/v1.0/auth/otp/reset-password`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });
  /**
   * No description
   *
   * @tags Emotions
   * @name CreateEmotions
   * @request POST:/api/v1.0/emotions
   * @secure
   */
  createEmotions = (data: CreateEmotionDto, params: RequestParams = {}) =>
    this.request<EmotionDto[], any>({
      path: `/api/v1.0/emotions`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Emotions
   * @name UpdateEmotions
   * @request PUT:/api/v1.0/emotions
   * @secure
   */
  updateEmotions = (data: CreateEmotionDto, params: RequestParams = {}) =>
    this.request<EmotionDto[], any>({
      path: `/api/v1.0/emotions`,
      method: "PUT",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Emotions
   * @name GetAllEmotions
   * @request GET:/api/v1.0/emotions
   * @secure
   */
  getAllEmotions = (
    query?: {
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
    },
    params: RequestParams = {},
  ) =>
    this.request<EmotionFindAllDto, any>({
      path: `/api/v1.0/emotions`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags EmotionStatistics
   * @name GetFrequentEmotions
   * @request GET:/api/v1.0/emotions/statistics/frequent
   * @secure
   */
  getFrequentEmotions = (
    query?: {
      /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
      from?: string;
      /** End date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
      to?: string;
      limit?: number;
    },
    params: RequestParams = {},
  ) =>
    this.request<FrequentEmotionDto[], any>({
      path: `/api/v1.0/emotions/statistics/frequent`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Dictionaries
   * @name GetEmotionsDict
   * @request GET:/api/v1.0/dictionaries/emotions
   * @secure
   */
  getEmotionsDict = (params: RequestParams = {}) =>
    this.request<DictionaryDto[], any>({
      path: `/api/v1.0/dictionaries/emotions`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Dictionaries
   * @name GetFeelingsDict
   * @request GET:/api/v1.0/dictionaries/feelings
   * @secure
   */
  getFeelingsDict = (params: RequestParams = {}) =>
    this.request<DictionaryDto[], any>({
      path: `/api/v1.0/dictionaries/feelings`,
      method: "GET",
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Feelings
   * @name CreateFeelings
   * @request POST:/api/v1.0/feelings
   * @secure
   */
  createFeelings = (data: CreateFeelingsDto, params: RequestParams = {}) =>
    this.request<FeelingDto[], any>({
      path: `/api/v1.0/feelings`,
      method: "POST",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Feelings
   * @name UpdateFeelings
   * @request PUT:/api/v1.0/feelings
   * @secure
   */
  updateFeelings = (data: CreateFeelingsDto, params: RequestParams = {}) =>
    this.request<FeelingDto[], any>({
      path: `/api/v1.0/feelings`,
      method: "PUT",
      body: data,
      secure: true,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags Feelings
   * @name GetAllFeelings
   * @request GET:/api/v1.0/feelings
   * @secure
   */
  getAllFeelings = (
    query?: {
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
    },
    params: RequestParams = {},
  ) =>
    this.request<FeelingFindAllDto, any>({
      path: `/api/v1.0/feelings`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags FeelingsStatistics
   * @name GetBestWorstFeelings
   * @request GET:/api/v1.0/feelings/statistics/best-worst
   * @secure
   */
  getBestWorstFeelings = (
    query?: {
      /** Start date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
      from?: string;
      /** End date in ISO format (e.g. 2025-03-22T00:00:00.000Z) */
      to?: string;
    },
    params: RequestParams = {},
  ) =>
    this.request<BestWorstFeelingsDto, any>({
      path: `/api/v1.0/feelings/statistics/best-worst`,
      method: "GET",
      query: query,
      secure: true,
      format: "json",
      ...params,
    });
  /**
   * No description
   *
   * @tags AI
   * @name GenerateOnboardingFeedback
   * @request POST:/api/v1.0/ai/onboarding-feedback
   */
  generateOnboardingFeedback = (
    data: GenerateOnboardingFeedbackDto,
    params: RequestParams = {},
  ) =>
    this.request<AiResponseDto, any>({
      path: `/api/v1.0/ai/onboarding-feedback`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      format: "json",
      ...params,
    });
}
