import { Dayjs } from "dayjs";

export type TThoughtForm = {
  id: string;
  date: Dayjs;
  title: string;
  content: string;
};

export type TDefalutThoughtForm = Partial<TThoughtForm>;

export type TThoughtFormProps = {
  onFinish: (values?: TThoughtForm) => void;
  onCancel?: () => void;
  error?: string;
  defaultValues?: TDefalutThoughtForm;
};
