import { ReactNode, useEffect } from "react";

import ReactDOM from "react-dom";
import clsx from "clsx";
import { useStyles } from "./modal.comp.styles";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  classNameOverlay?: string;
};

export const Modal = ({
  isOpen,
  onClose,
  children,
  classNameOverlay,
}: Props) => {
  const classes = useStyles();
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className={clsx(classes.overlay, classNameOverlay)} onClick={onClose}>
      <div className={classes.modal} onClick={(e) => e.stopPropagation()}>
        <div className={classes.scrollArea}>{children}</div>
      </div>
    </div>,
    document.body
  );
};
