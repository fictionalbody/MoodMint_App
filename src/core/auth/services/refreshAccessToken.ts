import {
  RefreshAccessTokenDocument,
  RefreshAccessTokenMutation,
} from '@/__generated__/graphql';

import { client } from '@/providers/AppApollo/client';

export const refreshAccessToken = async (refreshToken: string) => {
  try {
    const response = await client.mutate<RefreshAccessTokenMutation>({
      mutation: RefreshAccessTokenDocument,
      variables: { refreshToken: refreshToken },
    });
    if (!response.data) throw response;
    return response.data.refreshAccessToken;
  } catch (err) {
    throw err;
  }
};
