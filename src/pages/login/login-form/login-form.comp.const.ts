import { formsTypes } from "@/core/shared/forms";
import { TLoginForm } from "./login-form.comp.types";
import { VALIDATE_PATTERNS } from "@/core/constants";

export const formDefaultValues: TLoginForm = {
  email: "",
  password: "",
};

export const loginFormFields = {
  email: {
    name: "email",
    validateTrigger: "onBlur",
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
    validateTrigger: "onBlur",
    rules: [
      { min: 8 },
      {
        required: true,
        pattern: VALIDATE_PATTERNS.PASSWORD,
        message:
          "Password must contain at least one number, one uppercase letter, and one special character",
      },
    ],
  },
} as const satisfies formsTypes.TFormFields<keyof TLoginForm>;
