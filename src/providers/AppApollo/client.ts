import { ApolloClient, HttpLink, InMemoryCache, from } from '@apollo/client';

import { authMiddleware } from './authMiddleware';
import { logoutMiddleware } from './logoutMiddleware';

// import { RefreshTokenDocument } from '@/__generated__/graphql.requests';

const httpLink = new HttpLink({ uri: import.meta.env.VITE_API_URL });

export const client = new ApolloClient({
  uri: import.meta.env.VITE_API_URL,
  cache: new InMemoryCache(),
  link: from([authMiddleware, logoutMiddleware, httpLink]),
});
