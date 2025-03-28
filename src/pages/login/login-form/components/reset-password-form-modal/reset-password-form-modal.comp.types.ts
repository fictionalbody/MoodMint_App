export type TResetPasswordForm = {
  otp: string;
  newPassword: string;
  confirmPassword: string;
};

export type Props = {
  open: boolean;
  onCancel?: () => void;
  email: string;
};
