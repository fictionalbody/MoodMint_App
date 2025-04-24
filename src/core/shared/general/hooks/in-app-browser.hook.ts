import { useEffect, useState } from "react";

export const useInAppBrowser = (
  detector: IInAppBrowserDetector = defaultDetector
) => {
  const [browser, setBrowser] = useState<InAppBrowser>(null);

  useEffect(() => {
    const ua = navigator.userAgent || "";
    setBrowser(detector.detect(ua));
  }, [detector]);

  return {
    isInAppBrowser: browser !== null,
    browser,
  };
};

type BrowserPattern = {
  name: Exclude<InAppBrowser, null>;
  match: (ua: string) => boolean;
};

class RegexInAppBrowserDetector implements IInAppBrowserDetector {
  private patterns: BrowserPattern[] = [
    { name: "facebook", match: (ua) => /FBAN|FBAV/.test(ua) },
    { name: "instagram", match: (ua) => /Instagram/.test(ua) },
    { name: "messenger", match: (ua) => /Messenger/.test(ua) },
    { name: "telegram", match: (ua) => /Telegram/.test(ua) },
    { name: "line", match: (ua) => /Line/.test(ua) },
    { name: "tiktok", match: (ua) => /TikTok/i.test(ua) },
    { name: "linkedin", match: (ua) => /LinkedInApp/i.test(ua) },
  ];

  detect(userAgent: string): InAppBrowser {
    const ua = userAgent || "";
    for (const pattern of this.patterns) {
      if (pattern.match(ua)) {
        return pattern.name;
      }
    }
    return null;
  }
}
const defaultDetector = new RegexInAppBrowserDetector();
type InAppBrowser =
  | "facebook"
  | "instagram"
  | "messenger"
  | "telegram"
  | "line"
  | "tiktok"
  | "linkedin"
  | null;

interface IInAppBrowserDetector {
  detect(userAgent: string): InAppBrowser;
}
