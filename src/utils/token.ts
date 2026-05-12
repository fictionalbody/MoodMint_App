import { JwtPayload, jwtDecode } from "jwt-decode";

const LOCAL_STORAGE_TOKEN_KEY = "jwt";

type Payload = JwtPayload & {
  fullName: string;
  email: string;
};

export const login = (token: string) => {
  setToken(token);
};

export const logout = () => {
  localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
};

export const isAuthenticated = () => !!getToken();

export const getUser = () => {
  const token = getToken();
  if (!token) return null;

  const payload = decodeToken(token);
  if (!payload) return null;

  return payload;
};

export const decodeToken = (token: string) => {
  try {
    return jwtDecode<Payload>(token);
  } catch {
    return null;
  }
};

export const getToken = () => localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);
export const setToken = (token: string) =>
  localStorage.setItem(LOCAL_STORAGE_TOKEN_KEY, token);
