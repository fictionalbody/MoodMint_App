import { JwtPayload, jwtDecode } from 'jwt-decode';

import { AuthUser } from '@/__generated__/graphql';

const LOCAL_STORAGE_TOKEN_KEY = 'jwt';
const LOCAL_STORAGE_REFRESH_TOKEN_KEY = 'jwt_refresh';

type Payload = JwtPayload & AuthUser;

export const login = (token: string, refreshToken: string) => {
  setToken(token);
  setRefreshToken(refreshToken);
};

export const logout = () => {
  localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
  localStorage.removeItem(LOCAL_STORAGE_REFRESH_TOKEN_KEY);
};

export const isAuthenticated = () => !!getToken();

export const getUser = () => {
  const token = getToken();
  if (!token) return null;
  const payload = jwtDecode<Payload>(token);
  if (!payload) return null;

  return payload;
};

export const getToken = () => localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);
export const getRefreshToken = () =>
  localStorage.getItem(LOCAL_STORAGE_REFRESH_TOKEN_KEY);
export const setToken = (token: string) =>
  localStorage.setItem(LOCAL_STORAGE_TOKEN_KEY, token);
export const setRefreshToken = (token: string) =>
  localStorage.setItem(LOCAL_STORAGE_REFRESH_TOKEN_KEY, token);
