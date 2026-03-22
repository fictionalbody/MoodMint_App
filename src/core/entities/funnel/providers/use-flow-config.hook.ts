import { useMemo } from "react";

import type { FunnelFlowConfig } from "../types/funnel.types";

interface UseFlowConfigResult {
  config: FunnelFlowConfig;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Config provider abstraction for funnel flow configs.
 *
 * Phase 1 (current): Returns the static config passed as argument. No async loading.
 * Phase 2 (CMS):     Will use React Query to fetch config from API, fallback to static.
 * Phase 3 (A/B):     Will determine experiment variant before selecting config.
 *
 * @param staticConfig - The default/static flow config to use.
 * @param _flowName - Reserved for future use (CMS/A/B variant selection).
 */
export function useFlowConfig(
  staticConfig: FunnelFlowConfig,
  _flowName?: string
): UseFlowConfigResult {
  const config = useMemo(() => staticConfig, [staticConfig]);

  return {
    config,
    isLoading: false,
    error: null,
  };
}
