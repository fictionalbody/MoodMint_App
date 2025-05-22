import { ESTIMATION_STEPS } from "./estimation-modal.comp.const";

export type TProps = {
  isOpen: boolean;
  onClose: () => void;
};
export type TStep = (typeof ESTIMATION_STEPS)[keyof typeof ESTIMATION_STEPS];
