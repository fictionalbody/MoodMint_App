import { RefObject, useEffect } from "react";

export function useScrollToTop(
  dep: any,
  ref?: RefObject<HTMLElement>,
  smooth: boolean = true
) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (ref?.current) {
      ref.current.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    } else {
      window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    }
  }, [dep]);
}
