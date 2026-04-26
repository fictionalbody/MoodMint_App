export type TRegisterForm = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreement: string;
};

export type TProps = {
  cbSubmit?: (email: string) => void;
};
