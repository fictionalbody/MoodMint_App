import { message } from "antd";
import { useCallback, useEffect, useMemo, useState } from "react";

import type { BeforeInstallPromptEvent } from "@/core/shared/pwa-install";
import { INSTRUCTION_STEP_COPY } from "../onboarding-instruction-step.copy";
import type {
  InstructionStepHeader,
  InstructionStepView,
  OnboardingInstructionStepProps,
} from "../onboarding-instruction-step.types";

export interface UseOnboardingInstructionStepResult {
  view: InstructionStepView;
  stepHeader: InstructionStepHeader;
}

export function useOnboardingInstructionStep({
  title = INSTRUCTION_STEP_COPY.defaults.title,
  description = INSTRUCTION_STEP_COPY.defaults.description,
  onComplete,
}: OnboardingInstructionStepProps): UseOnboardingInstructionStepResult {
  const isMobile = useMemo(
    () => /iPhone|iPad|iPod|Android/i.test(navigator.userAgent),
    [],
  );

  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(
      () => window.__pwaInstallPrompt ?? null,
    );

  useEffect(() => {
    if (isMobile || installPrompt) return;

    const handler = (e: Event) => {
      e.preventDefault();
      // ONE allowed DOM-boundary cast: BeforeInstallPromptEvent is a non-standard
      // browser API not in TypeScript's lib.dom — the type is defined in pwa-install.ts.
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, [isMobile, installPrompt]);

  const handleInstall = useCallback(async () => {
    if (!installPrompt) return;
    const { outcome } = await installPrompt.prompt();
    // Event is consumed after prompt() — clear it so useEffect can re-listen
    setInstallPrompt(null);
    window.__pwaInstallPrompt = undefined;
    if (outcome === "dismissed") return;
    onComplete?.();
  }, [installPrompt, onComplete]);

  const handleCopy = useCallback(() => {
    const text = location.origin;
    const showSuccess = () =>
      void message.success(INSTRUCTION_STEP_COPY.mobile.clipboard.successMessage);
    const showError = () =>
      void message.error(INSTRUCTION_STEP_COPY.mobile.clipboard.errorMessage);

    // Synchronous execCommand runs within the user gesture on iOS Safari.
    // navigator.clipboard.writeText is async — after its await, iOS no longer
    // considers subsequent execCommand calls part of the user gesture.
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.cssText =
      "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0.01";
    textarea.contentEditable = "true";
    textarea.readOnly = false;
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.setSelectionRange(0, text.length);
    let legacyCopied = false;
    try {
      legacyCopied = document.execCommand("copy");
    } catch { /* ignore */ }
    textarea.remove();

    if (legacyCopied) {
      showSuccess();
      return;
    }

    // Modern API fallback for browsers that block execCommand
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(text)
        .then(showSuccess)
        .catch(showError);
      return;
    }

    showError();
  }, []);

  const stepHeader: InstructionStepHeader = useMemo(
    () => ({ title, subtitle: description }),
    [title, description],
  );

  const view: InstructionStepView = useMemo(() => {
    if (isMobile) {
      return { kind: "mobile", onComplete, onCopy: handleCopy };
    }
    if (installPrompt) {
      return {
        kind: "desktop_with_prompt",
        onComplete,
        onInstall: handleInstall,
      };
    }
    return { kind: "desktop_no_prompt", onComplete };
  }, [isMobile, installPrompt, onComplete, handleCopy, handleInstall]);

  return { view, stepHeader };
}
