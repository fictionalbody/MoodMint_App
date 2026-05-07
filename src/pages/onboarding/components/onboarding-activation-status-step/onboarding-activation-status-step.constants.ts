/** Interval between activation status polls while the webhook is pending. */
export const ACTIVATION_STATUS_POLL_MS = 2500;

/** Stop polling after this window and show recovery UI if still on `created` / errored. */
export const ACTIVATION_STATUS_POLL_WINDOW_MS = 5 * 60 * 1000;
