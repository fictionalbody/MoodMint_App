import { Dayjs } from "dayjs";

export type TThoughtForm = {
  id?: string;
  date: Dayjs;
  title: string;
  content: string;
};

export type TThoughtFormProps = {
  onFinish: (values: TThoughtForm) => void;
  onCancel?: () => void;
  error?: string;
  thoughtId?: string;
};
