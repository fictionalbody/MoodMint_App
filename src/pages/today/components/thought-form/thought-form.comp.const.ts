import { formsTypes } from "@/core/shared/forms";
import { TThoughtForm } from "./thought-form.comp.types";
export const MAX_LENGTH_CONTENT = 1000;
export const loginFormFields = {
  id: {
    name: "id",
    noStyle: true,
  },
  date: {
    name: "date",
    rules: [
      {
        required: true,
      },
    ],
  },
  title: {
    name: "title",
    rules: [
      { min: 2 },
      { max: 50 },
      {
        required: true,
      },
    ],
  },
  // isAssignedToMood: {
  //   name: 'isAssignedToMood',
  //   label: 'Assign to mood',
  //   required: false,
  //   rules: [
  //     {
  //       required: true,
  //     },
  //   ],
  // },
  content: {
    name: "content",
    rules: [{ required: true, message: "Please enter content" }],
  },
} as const satisfies formsTypes.TFormFields<keyof TThoughtForm>;
