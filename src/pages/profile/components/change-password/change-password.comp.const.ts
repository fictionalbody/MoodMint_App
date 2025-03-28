import { VALIDATE_PATTERNS } from "@/core/constants";
import { TChangePasswordForm } from "./change-password.comp.types";
import { formsTypes } from "@/core/shared/forms";

export const formDefaultValues: TChangePasswordForm = {
  currentPassword: "",
  newPassword: "",
};

const passwordRules = [
  {
    required: true,
    pattern: VALIDATE_PATTERNS.PASSWORD,
    message:
      "Password must contain at least one number, one uppercase letter, and one special character",
  },

  { min: 8 },
];
export const changePasswordFormRules = {
  currentPassword: {
    name: "currentPassword",
    label: "Current password",
    rules: passwordRules,
    extra:
      "Must be at least 8 characters, and include uppercase, lowercase, number, and special character.",
  },
  newPassword: {
    name: "newPassword",
    label: "New password",
    validateTrigger: "onBlur",
    rules: passwordRules,
  },
} as const satisfies formsTypes.TFormFields<keyof TChangePasswordForm>;
