import { VALIDATE_PATTERNS } from "@/core/constants";
import { formsTypes } from "@/core/shared/forms";
import { TResetPasswordForm } from "./reset-password-form-modal.comp.types";

export const formDefaultValues: TResetPasswordForm = {
  otp: "",
  newPassword: "",
  confirmPassword: "",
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
export const resetPasswordFormRules = {
  otp: {
    name: "otp",
    label: "OTP Code",
    rules: [
      {
        required: true,
        pattern: /^\d{6}$/,
        message: "OTP code must be exactly 6 digits.",
      },
    ],
  },
  newPassword: {
    name: "newPassword",
    label: "New password",
    rules: [...passwordRules],
    extra:
      "Must be at least 8 characters, and include uppercase, lowercase, number, and special character.",
    hasFeedback: true,
  },
  confirmPassword: {
    name: "confirmPassword",
    label: "Confirm password",
    dependencies: ["newPassword"],
    hasFeedback: true,
    validateTrigger: "onBlur",
    rules: [
      ...passwordRules,
      ({ getFieldValue }) => ({
        validator(_, value) {
          if (!value || getFieldValue("newPassword") === value) {
            return Promise.resolve();
          }
          return Promise.reject(
            new Error("The new password that you entered do not match!")
          );
        },
      }),
    ],
  },
} as const satisfies formsTypes.TFormFields<keyof TResetPasswordForm>;
