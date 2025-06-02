import { VALIDATE_PATTERNS } from "@/core/constants";
import { TRegisterForm } from "./signup-form.comp.types";
import { formsTypes } from "@/core/shared/forms";

export const formDefaultValues: TRegisterForm = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreement: "",
};

export const registerFormRules = {
  firstName: {
    name: "firstName",
    label: "First Name",
    rules: [
      {
        required: true,
        message: "Please input your First Name!",
      },
    ],
  },
  lastName: {
    name: "lastName",
    label: "Last Name",
    rules: [
      {
        required: true,
        message: "Please input your Last Name!",
      },
    ],
  },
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
      {
        required: true,
        pattern: VALIDATE_PATTERNS.PASSWORD,
        message:
          "Password must contain at least one number, one uppercase letter, and one special character",
      },

      {
        min: 8,
        max: 64,
        message: "Password must be between 8 and 64 characters",
      },
    ],
    extra:
      "Must be at least 8 characters, and include uppercase, lowercase, number, and special character.",
    hasFeedback: true,
  },
  confirmPassword: {
    name: "confirmPassword",
    label: "Confirm Password",
    dependencies: ["password"],
    hasFeedback: true,
    validateTrigger: "onBlur",
    rules: [
      {
        required: true,
        pattern: VALIDATE_PATTERNS.PASSWORD,
        message:
          "Password must contain at least one number, one uppercase letter, and one special character",
      },
      {
        min: 8,
        max: 64,
        message: "Password must be between 8 and 64 characters",
      },
      ({ getFieldValue }) => ({
        validator(_, value) {
          if (!value || getFieldValue("password") === value) {
            return Promise.resolve();
          }
          return Promise.reject(
            new Error("The new password that you entered do not match!")
          );
        },
      }),
    ],
  },
  agreement: {
    name: "agreement",
    valuePropName: "checked",
    rules: [
      {
        validator: (_, value) =>
          value
            ? Promise.resolve()
            : Promise.reject(new Error("Should accept agreement")),
      },
    ],
  },
} as const satisfies formsTypes.TFormFields<keyof TRegisterForm>;

export const formItemLayout = {
  labelCol: {
    xs: { span: 24 },
    sm: { span: 10 },
  },
  wrapperCol: {
    xs: { span: 24 },
    sm: { span: 16 },
  },
};

export const tailFormItemLayout = {
  wrapperCol: {
    xs: {
      span: 24,
      offset: 0,
    },
    sm: {
      span: 16,
      offset: 8,
    },
  },
};
