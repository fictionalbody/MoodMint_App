export type TChangePasswordForm = {
  currentPassword: string;
  newPassword: string;
};

export type TProps = {
  cbSubmit?: () => void;
};
