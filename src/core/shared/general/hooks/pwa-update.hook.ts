import { useCallback, useEffect, useRef, useState } from "react";

import { registerSW } from "virtual:pwa-register";

type UsePWAUpdateResult = {
  needRefresh: boolean;
  isUpdating: boolean;
  updateServiceWorker: () => Promise<void>;
  error: string | null;
};

const UPDATE_TIMEOUT = 10000; // 10 секунд

export const usePWAUpdate = (
  checkIntervalMs: number = 10 * 60 * 1000
): UsePWAUpdateResult => {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const controllerChangeHandler = useRef<(() => void) | null>(null);
  const updateSWRef = useRef<ReturnType<typeof registerSW> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    updateSWRef.current = registerSW({
      onNeedRefresh: () => setNeedRefresh(true),
      onOfflineReady: () => {},
    });

    const interval = setInterval(() => {
      navigator.serviceWorker
        .getRegistration()
        .then((reg) => reg?.update().catch(console.warn))
        .catch(console.warn);
    }, checkIntervalMs);

    return () => {
      clearInterval(interval);
      if (controllerChangeHandler.current) {
        navigator.serviceWorker?.removeEventListener(
          "controllerchange",
          controllerChangeHandler.current
        );
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [checkIntervalMs]);

  const updateServiceWorker = useCallback(async () => {
    setIsUpdating(true);
    setError(null);

    // Очищення перед новою підпискою
    if (controllerChangeHandler.current) {
      navigator.serviceWorker?.removeEventListener(
        "controllerchange",
        controllerChangeHandler.current
      );
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    let finished = false;

    controllerChangeHandler.current = () => {
      if (finished) return;
      finished = true;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      window.location.reload();
    };

    navigator.serviceWorker?.addEventListener(
      "controllerchange",
      controllerChangeHandler.current
    );

    timeoutRef.current = setTimeout(() => {
      if (finished) return;
      finished = true;
      setIsUpdating(false);
      setError(
        "Update failed: couldn't activate new version. Please try again later."
      );
      navigator.serviceWorker?.removeEventListener(
        "controllerchange",
        controllerChangeHandler.current!
      );
    }, UPDATE_TIMEOUT);

    try {
      await updateSWRef.current?.(true);
    } catch (e) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setIsUpdating(false);
      setError(e instanceof Error ? e.message : String(e));
      navigator.serviceWorker?.removeEventListener(
        "controllerchange",
        controllerChangeHandler.current!
      );
    }
  }, []);

  return { needRefresh, isUpdating, updateServiceWorker, error };
};
