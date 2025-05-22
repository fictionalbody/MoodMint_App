import { useLocation } from "react-router-dom";

export const useUrlQuery = <
  T extends Record<string, string | undefined>
>(): T => {
  const { search } = useLocation();
  const params = new URLSearchParams(search);

  const query = {} as T;
  for (const [key, value] of params.entries()) {
    query[key as keyof T] = value as T[keyof T];
  }

  return query;
};
