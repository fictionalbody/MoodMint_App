import { ApolloLink } from '@apollo/client';
import { tokenUtils } from '@/utils';

export const authMiddleware = new ApolloLink((operation, forward) => {
  const token = tokenUtils.getToken();
  operation.setContext(({ headers = {} }) => ({
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  }));

  return forward(operation);
});
