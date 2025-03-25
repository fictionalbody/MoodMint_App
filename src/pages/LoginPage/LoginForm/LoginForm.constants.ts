import { formsTypes } from "@/core/shared/forms";
import { TLoginForm } from "./LoginForm.types";

export const formDefaultValues: TLoginForm = {
  email: "",
  password: "",
};

export const loginFormFields = {
  email: {
    name: "email",
    label: "E-mail",
    rules: [
      {
        type: "email",
        message: "The input is not valid E-mail!",
      },
      {
        required: true,
        message: "Please input your E-mail!",
      },
    ],
  },
  password: {
    name: "password",
    label: "Password",
    rules: [
      { min: 8 },
      {
        required: true,
        // pattern: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
        // message:
        //   'Password must contain at least one number, one uppercase letter, and one special character',
      },
    ],
  },
} as const satisfies formsTypes.TFormFields<keyof TLoginForm>;
