import type { FunnelFlowConfig } from "../types/funnel.types";
import { isFeedbackWithImg } from "../types/funnel.guards";

/** Extract all images from flow config (feedback steps + contentRules images). */
export function extractFlowImages(flow: FunnelFlowConfig): string[] {
  const images: string[] = [];

  for (const step of flow.steps) {
    // Feedback step main image
    if (isFeedbackWithImg(step)) {
      images.push(step.img);
    }

    // Images from contentRules (any step type can have them)
    if (step.contentRules) {
      for (const rule of step.contentRules) {
        if (rule.content.img) {
          images.push(rule.content.img);
        }
      }
    }

    // Fallback image
    if (step.fallback?.img) {
      images.push(step.fallback.img);
    }
  }

  return [...new Set(images)];
}

/** Preload images via Image() — browser caches them before actual display. */
export function preloadImages(urls: string[]): void {
  urls.forEach((url) => {
    const img = new Image();
    img.src = url;
  });
}
