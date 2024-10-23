import { APP_URLS } from '@/configs';
import { Observable } from '@apollo/client';
import { authServices } from '@/core/auth';
import { onError } from '@apollo/client/link/error';
import { tokenUtils } from '@/utils';

export const logoutMiddleware = onError(
  ({ graphQLErrors, networkError, operation, forward }) => {
    if (networkError) console.log(`[Network error]: ${networkError}`);
    if (!graphQLErrors) return;
    const userLogout = () => {
      tokenUtils.logout();
      window.location.href = APP_URLS.login;
    };
    const refreshToken = tokenUtils.getRefreshToken();

    for (let err of graphQLErrors) {
      switch (err.extensions?.code) {
        case 'UNAUTHORIZED':
          if (!refreshToken) return userLogout();

          return new Observable((observer) => {
            authServices
              .refreshAccessToken(refreshToken)
              .then(({ accessToken, refreshToken }) => {
                tokenUtils.login(accessToken, refreshToken);

                operation.setContext(({ headers = {} }) => ({
                  headers: {
                    ...headers,
                    Authorization: `Bearer ${accessToken}`,
                  },
                }));

                forward(operation).subscribe({
                  next: observer.next.bind(observer),
                  error: observer.error.bind(observer),
                  complete: observer.complete.bind(observer),
                });
              })
              .catch((err) => {
                userLogout();
                observer.error(err);
              });
          });
      }
    }
  }
);
