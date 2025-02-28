import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTimeISO: { input: any; output: any; }
};

export type AuthResponse = {
  __typename?: 'AuthResponse';
  accessToken: Scalars['String']['output'];
  refreshToken: Scalars['String']['output'];
  user: AuthUser;
};

export type AuthUser = {
  __typename?: 'AuthUser';
  fullName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  role: Scalars['String']['output'];
};

export type MoodModel = {
  __typename?: 'MoodModel';
  createdAt: Scalars['DateTimeISO']['output'];
  id: Scalars['ID']['output'];
  rating: Scalars['Int']['output'];
  updatedAt: Scalars['DateTimeISO']['output'];
  userId: Scalars['ID']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createMood: MoodModel;
  createThought: ThoughtModel;
  createUser: UserModel;
  emailConfirmation: AuthResponse;
  login: AuthResponse;
  refreshAccessToken: AuthResponse;
  updThought: ThoughtModel;
};


export type MutationCreateMoodArgs = {
  rating: Scalars['Float']['input'];
};


export type MutationCreateThoughtArgs = {
  thought: ThoughtInput;
};


export type MutationCreateUserArgs = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationEmailConfirmationArgs = {
  token: Scalars['String']['input'];
};


export type MutationLoginArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationRefreshAccessTokenArgs = {
  refreshToken: Scalars['String']['input'];
};


export type MutationUpdThoughtArgs = {
  thought: UpdThoughtInput;
};

export type Query = {
  __typename?: 'Query';
  me: UserModel;
  thoughtById: ThoughtModel;
  user: UserModel;
  userMoodsByPeriodToToday: Array<MoodModel>;
  userThoughtsByPeriodToToday: Array<ThoughtModel>;
  userTodayThought: ThoughtModel;
  users: Array<UserModel>;
};


export type QueryThoughtByIdArgs = {
  id: Scalars['String']['input'];
};


export type QueryUserArgs = {
  id: Scalars['String']['input'];
};


export type QueryUserMoodsByPeriodToTodayArgs = {
  startDate: Scalars['DateTimeISO']['input'];
};


export type QueryUserThoughtsByPeriodToTodayArgs = {
  startDate: Scalars['DateTimeISO']['input'];
};

export type ThoughtInput = {
  content: Scalars['String']['input'];
  date: Scalars['DateTimeISO']['input'];
  title: Scalars['String']['input'];
};

export type ThoughtModel = {
  __typename?: 'ThoughtModel';
  appearedAt: Scalars['DateTimeISO']['output'];
  /** Markdown content */
  content: Scalars['String']['output'];
  createdAt: Scalars['DateTimeISO']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTimeISO']['output'];
  userId: Scalars['ID']['output'];
};

export type UpdThoughtInput = {
  content: Scalars['String']['input'];
  date: Scalars['DateTimeISO']['input'];
  id: Scalars['ID']['input'];
  title: Scalars['String']['input'];
};

export type UserModel = {
  __typename?: 'UserModel';
  createdAt: Scalars['DateTimeISO']['output'];
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
  role: Scalars['String']['output'];
  updatedAt: Scalars['DateTimeISO']['output'];
};

export type EmailConfirmationMutationVariables = Exact<{
  token: Scalars['String']['input'];
}>;


export type EmailConfirmationMutation = { __typename?: 'Mutation', emailConfirmation: { __typename?: 'AuthResponse', accessToken: string, refreshToken: string } };

export type LoginMutationVariables = Exact<{
  password: Scalars['String']['input'];
  email: Scalars['String']['input'];
}>;


export type LoginMutation = { __typename?: 'Mutation', login: { __typename?: 'AuthResponse', accessToken: string, refreshToken: string } };

export type SignupMutationVariables = Exact<{
  password: Scalars['String']['input'];
  email: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
}>;


export type SignupMutation = { __typename?: 'Mutation', createUser: { __typename?: 'UserModel', id: string, role: string, firstName: string, lastName: string, email: string, createdAt: any, updatedAt: any } };

export type RefreshAccessTokenMutationVariables = Exact<{
  refreshToken: Scalars['String']['input'];
}>;


export type RefreshAccessTokenMutation = { __typename?: 'Mutation', refreshAccessToken: { __typename?: 'AuthResponse', accessToken: string, refreshToken: string, user: { __typename?: 'AuthUser', id: string, fullName: string, role: string } } };

export type MoodByRatingMutationVariables = Exact<{
  rating: Scalars['Float']['input'];
}>;


export type MoodByRatingMutation = { __typename?: 'Mutation', createMood: { __typename?: 'MoodModel', id: string, rating: number, userId: string, createdAt: any, updatedAt: any } };

export type UserMoodsByPeriodToTodayQueryVariables = Exact<{
  startDate: Scalars['DateTimeISO']['input'];
}>;


export type UserMoodsByPeriodToTodayQuery = { __typename?: 'Query', userMoodsByPeriodToToday: Array<{ __typename?: 'MoodModel', id: string, rating: number, userId: string, createdAt: any, updatedAt: any }> };

export type ThoughtMutationVariables = Exact<{
  thought: ThoughtInput;
}>;


export type ThoughtMutation = { __typename?: 'Mutation', createThought: { __typename?: 'ThoughtModel', id: string, userId: string, title: string, content: string, appearedAt: any, createdAt: any, updatedAt: any } };

export type UpdThoughtMutationVariables = Exact<{
  thought: UpdThoughtInput;
}>;


export type UpdThoughtMutation = { __typename?: 'Mutation', updThought: { __typename?: 'ThoughtModel', id: string, userId: string, title: string, content: string, appearedAt: any, createdAt: any, updatedAt: any } };

export type UserThoughtsByPeriodToTodayQueryVariables = Exact<{
  startDate: Scalars['DateTimeISO']['input'];
}>;


export type UserThoughtsByPeriodToTodayQuery = { __typename?: 'Query', userThoughtsByPeriodToToday: Array<{ __typename?: 'ThoughtModel', id: string, userId: string, title: string, content: string, appearedAt: any, createdAt: any, updatedAt: any }> };

export type UserTodayThoughtQueryVariables = Exact<{ [key: string]: never; }>;


export type UserTodayThoughtQuery = { __typename?: 'Query', userTodayThought: { __typename?: 'ThoughtModel', id: string, userId: string, title: string, content: string, appearedAt: any, createdAt: any, updatedAt: any } };

export type ThoughtByIdQueryVariables = Exact<{
  thoughtByIdId: Scalars['String']['input'];
}>;


export type ThoughtByIdQuery = { __typename?: 'Query', thoughtById: { __typename?: 'ThoughtModel', id: string, userId: string, title: string, content: string, appearedAt: any, createdAt: any, updatedAt: any } };


export const EmailConfirmationDocument = gql`
    mutation EmailConfirmation($token: String!) {
  emailConfirmation(token: $token) {
    accessToken
    refreshToken
  }
}
    `;
export type EmailConfirmationMutationFn = Apollo.MutationFunction<EmailConfirmationMutation, EmailConfirmationMutationVariables>;

/**
 * __useEmailConfirmationMutation__
 *
 * To run a mutation, you first call `useEmailConfirmationMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useEmailConfirmationMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [emailConfirmationMutation, { data, loading, error }] = useEmailConfirmationMutation({
 *   variables: {
 *      token: // value for 'token'
 *   },
 * });
 */
export function useEmailConfirmationMutation(baseOptions?: Apollo.MutationHookOptions<EmailConfirmationMutation, EmailConfirmationMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<EmailConfirmationMutation, EmailConfirmationMutationVariables>(EmailConfirmationDocument, options);
      }
export type EmailConfirmationMutationHookResult = ReturnType<typeof useEmailConfirmationMutation>;
export type EmailConfirmationMutationResult = Apollo.MutationResult<EmailConfirmationMutation>;
export type EmailConfirmationMutationOptions = Apollo.BaseMutationOptions<EmailConfirmationMutation, EmailConfirmationMutationVariables>;
export const LoginDocument = gql`
    mutation Login($password: String!, $email: String!) {
  login(password: $password, email: $email) {
    accessToken
    refreshToken
  }
}
    `;
export type LoginMutationFn = Apollo.MutationFunction<LoginMutation, LoginMutationVariables>;

/**
 * __useLoginMutation__
 *
 * To run a mutation, you first call `useLoginMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useLoginMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [loginMutation, { data, loading, error }] = useLoginMutation({
 *   variables: {
 *      password: // value for 'password'
 *      email: // value for 'email'
 *   },
 * });
 */
export function useLoginMutation(baseOptions?: Apollo.MutationHookOptions<LoginMutation, LoginMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<LoginMutation, LoginMutationVariables>(LoginDocument, options);
      }
export type LoginMutationHookResult = ReturnType<typeof useLoginMutation>;
export type LoginMutationResult = Apollo.MutationResult<LoginMutation>;
export type LoginMutationOptions = Apollo.BaseMutationOptions<LoginMutation, LoginMutationVariables>;
export const SignupDocument = gql`
    mutation Signup($password: String!, $email: String!, $lastName: String!, $firstName: String!) {
  createUser(
    password: $password
    email: $email
    lastName: $lastName
    firstName: $firstName
  ) {
    id
    role
    firstName
    lastName
    email
    createdAt
    updatedAt
  }
}
    `;
export type SignupMutationFn = Apollo.MutationFunction<SignupMutation, SignupMutationVariables>;

/**
 * __useSignupMutation__
 *
 * To run a mutation, you first call `useSignupMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useSignupMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [signupMutation, { data, loading, error }] = useSignupMutation({
 *   variables: {
 *      password: // value for 'password'
 *      email: // value for 'email'
 *      lastName: // value for 'lastName'
 *      firstName: // value for 'firstName'
 *   },
 * });
 */
export function useSignupMutation(baseOptions?: Apollo.MutationHookOptions<SignupMutation, SignupMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<SignupMutation, SignupMutationVariables>(SignupDocument, options);
      }
export type SignupMutationHookResult = ReturnType<typeof useSignupMutation>;
export type SignupMutationResult = Apollo.MutationResult<SignupMutation>;
export type SignupMutationOptions = Apollo.BaseMutationOptions<SignupMutation, SignupMutationVariables>;
export const RefreshAccessTokenDocument = gql`
    mutation RefreshAccessToken($refreshToken: String!) {
  refreshAccessToken(refreshToken: $refreshToken) {
    accessToken
    refreshToken
    user {
      id
      fullName
      role
    }
  }
}
    `;
export type RefreshAccessTokenMutationFn = Apollo.MutationFunction<RefreshAccessTokenMutation, RefreshAccessTokenMutationVariables>;

/**
 * __useRefreshAccessTokenMutation__
 *
 * To run a mutation, you first call `useRefreshAccessTokenMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useRefreshAccessTokenMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [refreshAccessTokenMutation, { data, loading, error }] = useRefreshAccessTokenMutation({
 *   variables: {
 *      refreshToken: // value for 'refreshToken'
 *   },
 * });
 */
export function useRefreshAccessTokenMutation(baseOptions?: Apollo.MutationHookOptions<RefreshAccessTokenMutation, RefreshAccessTokenMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<RefreshAccessTokenMutation, RefreshAccessTokenMutationVariables>(RefreshAccessTokenDocument, options);
      }
export type RefreshAccessTokenMutationHookResult = ReturnType<typeof useRefreshAccessTokenMutation>;
export type RefreshAccessTokenMutationResult = Apollo.MutationResult<RefreshAccessTokenMutation>;
export type RefreshAccessTokenMutationOptions = Apollo.BaseMutationOptions<RefreshAccessTokenMutation, RefreshAccessTokenMutationVariables>;
export const MoodByRatingDocument = gql`
    mutation MoodByRating($rating: Float!) {
  createMood(rating: $rating) {
    id
    rating
    userId
    createdAt
    updatedAt
  }
}
    `;
export type MoodByRatingMutationFn = Apollo.MutationFunction<MoodByRatingMutation, MoodByRatingMutationVariables>;

/**
 * __useMoodByRatingMutation__
 *
 * To run a mutation, you first call `useMoodByRatingMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useMoodByRatingMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [moodByRatingMutation, { data, loading, error }] = useMoodByRatingMutation({
 *   variables: {
 *      rating: // value for 'rating'
 *   },
 * });
 */
export function useMoodByRatingMutation(baseOptions?: Apollo.MutationHookOptions<MoodByRatingMutation, MoodByRatingMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<MoodByRatingMutation, MoodByRatingMutationVariables>(MoodByRatingDocument, options);
      }
export type MoodByRatingMutationHookResult = ReturnType<typeof useMoodByRatingMutation>;
export type MoodByRatingMutationResult = Apollo.MutationResult<MoodByRatingMutation>;
export type MoodByRatingMutationOptions = Apollo.BaseMutationOptions<MoodByRatingMutation, MoodByRatingMutationVariables>;
export const UserMoodsByPeriodToTodayDocument = gql`
    query UserMoodsByPeriodToToday($startDate: DateTimeISO!) {
  userMoodsByPeriodToToday(startDate: $startDate) {
    id
    rating
    userId
    createdAt
    updatedAt
  }
}
    `;

/**
 * __useUserMoodsByPeriodToTodayQuery__
 *
 * To run a query within a React component, call `useUserMoodsByPeriodToTodayQuery` and pass it any options that fit your needs.
 * When your component renders, `useUserMoodsByPeriodToTodayQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useUserMoodsByPeriodToTodayQuery({
 *   variables: {
 *      startDate: // value for 'startDate'
 *   },
 * });
 */
export function useUserMoodsByPeriodToTodayQuery(baseOptions: Apollo.QueryHookOptions<UserMoodsByPeriodToTodayQuery, UserMoodsByPeriodToTodayQueryVariables> & ({ variables: UserMoodsByPeriodToTodayQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<UserMoodsByPeriodToTodayQuery, UserMoodsByPeriodToTodayQueryVariables>(UserMoodsByPeriodToTodayDocument, options);
      }
export function useUserMoodsByPeriodToTodayLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<UserMoodsByPeriodToTodayQuery, UserMoodsByPeriodToTodayQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<UserMoodsByPeriodToTodayQuery, UserMoodsByPeriodToTodayQueryVariables>(UserMoodsByPeriodToTodayDocument, options);
        }
export function useUserMoodsByPeriodToTodaySuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<UserMoodsByPeriodToTodayQuery, UserMoodsByPeriodToTodayQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<UserMoodsByPeriodToTodayQuery, UserMoodsByPeriodToTodayQueryVariables>(UserMoodsByPeriodToTodayDocument, options);
        }
export type UserMoodsByPeriodToTodayQueryHookResult = ReturnType<typeof useUserMoodsByPeriodToTodayQuery>;
export type UserMoodsByPeriodToTodayLazyQueryHookResult = ReturnType<typeof useUserMoodsByPeriodToTodayLazyQuery>;
export type UserMoodsByPeriodToTodaySuspenseQueryHookResult = ReturnType<typeof useUserMoodsByPeriodToTodaySuspenseQuery>;
export type UserMoodsByPeriodToTodayQueryResult = Apollo.QueryResult<UserMoodsByPeriodToTodayQuery, UserMoodsByPeriodToTodayQueryVariables>;
export const ThoughtDocument = gql`
    mutation Thought($thought: ThoughtInput!) {
  createThought(thought: $thought) {
    id
    userId
    title
    content
    appearedAt
    createdAt
    updatedAt
  }
}
    `;
export type ThoughtMutationFn = Apollo.MutationFunction<ThoughtMutation, ThoughtMutationVariables>;

/**
 * __useThoughtMutation__
 *
 * To run a mutation, you first call `useThoughtMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useThoughtMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [thoughtMutation, { data, loading, error }] = useThoughtMutation({
 *   variables: {
 *      thought: // value for 'thought'
 *   },
 * });
 */
export function useThoughtMutation(baseOptions?: Apollo.MutationHookOptions<ThoughtMutation, ThoughtMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<ThoughtMutation, ThoughtMutationVariables>(ThoughtDocument, options);
      }
export type ThoughtMutationHookResult = ReturnType<typeof useThoughtMutation>;
export type ThoughtMutationResult = Apollo.MutationResult<ThoughtMutation>;
export type ThoughtMutationOptions = Apollo.BaseMutationOptions<ThoughtMutation, ThoughtMutationVariables>;
export const UpdThoughtDocument = gql`
    mutation UpdThought($thought: UpdThoughtInput!) {
  updThought(thought: $thought) {
    id
    userId
    title
    content
    appearedAt
    createdAt
    updatedAt
  }
}
    `;
export type UpdThoughtMutationFn = Apollo.MutationFunction<UpdThoughtMutation, UpdThoughtMutationVariables>;

/**
 * __useUpdThoughtMutation__
 *
 * To run a mutation, you first call `useUpdThoughtMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useUpdThoughtMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [updThoughtMutation, { data, loading, error }] = useUpdThoughtMutation({
 *   variables: {
 *      thought: // value for 'thought'
 *   },
 * });
 */
export function useUpdThoughtMutation(baseOptions?: Apollo.MutationHookOptions<UpdThoughtMutation, UpdThoughtMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<UpdThoughtMutation, UpdThoughtMutationVariables>(UpdThoughtDocument, options);
      }
export type UpdThoughtMutationHookResult = ReturnType<typeof useUpdThoughtMutation>;
export type UpdThoughtMutationResult = Apollo.MutationResult<UpdThoughtMutation>;
export type UpdThoughtMutationOptions = Apollo.BaseMutationOptions<UpdThoughtMutation, UpdThoughtMutationVariables>;
export const UserThoughtsByPeriodToTodayDocument = gql`
    query UserThoughtsByPeriodToToday($startDate: DateTimeISO!) {
  userThoughtsByPeriodToToday(startDate: $startDate) {
    id
    userId
    title
    content
    appearedAt
    createdAt
    updatedAt
  }
}
    `;

/**
 * __useUserThoughtsByPeriodToTodayQuery__
 *
 * To run a query within a React component, call `useUserThoughtsByPeriodToTodayQuery` and pass it any options that fit your needs.
 * When your component renders, `useUserThoughtsByPeriodToTodayQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useUserThoughtsByPeriodToTodayQuery({
 *   variables: {
 *      startDate: // value for 'startDate'
 *   },
 * });
 */
export function useUserThoughtsByPeriodToTodayQuery(baseOptions: Apollo.QueryHookOptions<UserThoughtsByPeriodToTodayQuery, UserThoughtsByPeriodToTodayQueryVariables> & ({ variables: UserThoughtsByPeriodToTodayQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<UserThoughtsByPeriodToTodayQuery, UserThoughtsByPeriodToTodayQueryVariables>(UserThoughtsByPeriodToTodayDocument, options);
      }
export function useUserThoughtsByPeriodToTodayLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<UserThoughtsByPeriodToTodayQuery, UserThoughtsByPeriodToTodayQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<UserThoughtsByPeriodToTodayQuery, UserThoughtsByPeriodToTodayQueryVariables>(UserThoughtsByPeriodToTodayDocument, options);
        }
export function useUserThoughtsByPeriodToTodaySuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<UserThoughtsByPeriodToTodayQuery, UserThoughtsByPeriodToTodayQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<UserThoughtsByPeriodToTodayQuery, UserThoughtsByPeriodToTodayQueryVariables>(UserThoughtsByPeriodToTodayDocument, options);
        }
export type UserThoughtsByPeriodToTodayQueryHookResult = ReturnType<typeof useUserThoughtsByPeriodToTodayQuery>;
export type UserThoughtsByPeriodToTodayLazyQueryHookResult = ReturnType<typeof useUserThoughtsByPeriodToTodayLazyQuery>;
export type UserThoughtsByPeriodToTodaySuspenseQueryHookResult = ReturnType<typeof useUserThoughtsByPeriodToTodaySuspenseQuery>;
export type UserThoughtsByPeriodToTodayQueryResult = Apollo.QueryResult<UserThoughtsByPeriodToTodayQuery, UserThoughtsByPeriodToTodayQueryVariables>;
export const UserTodayThoughtDocument = gql`
    query UserTodayThought {
  userTodayThought {
    id
    userId
    title
    content
    appearedAt
    createdAt
    updatedAt
  }
}
    `;

/**
 * __useUserTodayThoughtQuery__
 *
 * To run a query within a React component, call `useUserTodayThoughtQuery` and pass it any options that fit your needs.
 * When your component renders, `useUserTodayThoughtQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useUserTodayThoughtQuery({
 *   variables: {
 *   },
 * });
 */
export function useUserTodayThoughtQuery(baseOptions?: Apollo.QueryHookOptions<UserTodayThoughtQuery, UserTodayThoughtQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<UserTodayThoughtQuery, UserTodayThoughtQueryVariables>(UserTodayThoughtDocument, options);
      }
export function useUserTodayThoughtLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<UserTodayThoughtQuery, UserTodayThoughtQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<UserTodayThoughtQuery, UserTodayThoughtQueryVariables>(UserTodayThoughtDocument, options);
        }
export function useUserTodayThoughtSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<UserTodayThoughtQuery, UserTodayThoughtQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<UserTodayThoughtQuery, UserTodayThoughtQueryVariables>(UserTodayThoughtDocument, options);
        }
export type UserTodayThoughtQueryHookResult = ReturnType<typeof useUserTodayThoughtQuery>;
export type UserTodayThoughtLazyQueryHookResult = ReturnType<typeof useUserTodayThoughtLazyQuery>;
export type UserTodayThoughtSuspenseQueryHookResult = ReturnType<typeof useUserTodayThoughtSuspenseQuery>;
export type UserTodayThoughtQueryResult = Apollo.QueryResult<UserTodayThoughtQuery, UserTodayThoughtQueryVariables>;
export const ThoughtByIdDocument = gql`
    query ThoughtById($thoughtByIdId: String!) {
  thoughtById(id: $thoughtByIdId) {
    id
    userId
    title
    content
    appearedAt
    createdAt
    updatedAt
  }
}
    `;

/**
 * __useThoughtByIdQuery__
 *
 * To run a query within a React component, call `useThoughtByIdQuery` and pass it any options that fit your needs.
 * When your component renders, `useThoughtByIdQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useThoughtByIdQuery({
 *   variables: {
 *      thoughtByIdId: // value for 'thoughtByIdId'
 *   },
 * });
 */
export function useThoughtByIdQuery(baseOptions: Apollo.QueryHookOptions<ThoughtByIdQuery, ThoughtByIdQueryVariables> & ({ variables: ThoughtByIdQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<ThoughtByIdQuery, ThoughtByIdQueryVariables>(ThoughtByIdDocument, options);
      }
export function useThoughtByIdLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<ThoughtByIdQuery, ThoughtByIdQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<ThoughtByIdQuery, ThoughtByIdQueryVariables>(ThoughtByIdDocument, options);
        }
export function useThoughtByIdSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<ThoughtByIdQuery, ThoughtByIdQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<ThoughtByIdQuery, ThoughtByIdQueryVariables>(ThoughtByIdDocument, options);
        }
export type ThoughtByIdQueryHookResult = ReturnType<typeof useThoughtByIdQuery>;
export type ThoughtByIdLazyQueryHookResult = ReturnType<typeof useThoughtByIdLazyQuery>;
export type ThoughtByIdSuspenseQueryHookResult = ReturnType<typeof useThoughtByIdSuspenseQuery>;
export type ThoughtByIdQueryResult = Apollo.QueryResult<ThoughtByIdQuery, ThoughtByIdQueryVariables>;