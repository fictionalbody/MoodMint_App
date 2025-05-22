import { APP_URLS } from "@/configs";

type PredictionPayload = {
  i: number;
  d: string;
};

export const createUrl = (index: number, date: string) => {
  const payload: PredictionPayload = { i: index, d: date };
  const json = JSON.stringify(payload);
  const base64 = btoa(json);
  return `${APP_URLS.predictions}/${base64}`;
};

export const decodeUrl = (encoded: string) => {
  const decoded = atob(decodeURIComponent(encoded));
  return JSON.parse(decoded) as PredictionPayload;
};
