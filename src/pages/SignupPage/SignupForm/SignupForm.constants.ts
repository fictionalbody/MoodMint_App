import { TFormFields } from '@/core/forms/forms.types';
import { TRegisterForm } from './SignupForm.types';

export const formDefaultValues: TRegisterForm = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreement: '',
};

export const registerFormRules = {
  firstName: {
    name: 'firstName',
    label: 'First Name',
    rules: [
      {
        required: true,
        message: 'Please input your First Name!',
      },
    ],
  },
  lastName: {
    name: 'lastName',
    label: 'Last Name',
    rules: [
      {
        required: true,
        message: 'Please input your Last Name!',
      },
    ],
  },
  email: {
    name: 'email',
    label: 'E-mail',
    rules: [
      {
        type: 'email',
        message: 'The input is not valid E-mail!',
      },
      {
        required: true,
        message: 'Please input your E-mail!',
      },
    ],
  },
  password: {
    name: 'password',
    label: 'Password',
    rules: [
      {
        required: true,
        message: 'Please input your password!',
      },
      { min: 8 },
    ],
    hasFeedback: true,
  },
  confirmPassword: {
    name: 'confirmPassword',
    label: 'Confirm Password',
    dependencies: ['password'],
    hasFeedback: true,
    rules: [
      {
        required: true,
        message: 'Please confirm your password!',
      },
      { min: 8 },
      ({ getFieldValue }) => ({
        validator(_, value) {
          if (!value || getFieldValue('password') === value) {
            return Promise.resolve();
          }
          return Promise.reject(
            new Error('The new password that you entered do not match!')
          );
        },
      }),
    ],
  },
  agreement: {
    name: 'agreement',
    valuePropName: 'checked',
    rules: [
      {
        validator: (_, value) =>
          value
            ? Promise.resolve()
            : Promise.reject(new Error('Should accept agreement')),
      },
    ],
  },
} as const satisfies TFormFields<keyof TRegisterForm>;

export const formItemLayout = {
  labelCol: {
    xs: { span: 24 },
    sm: { span: 8 },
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
