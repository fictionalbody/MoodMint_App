/**
 * Paddle checkout service (stub).
 *
 * Phase 5: Replace with real Paddle.js integration.
 * Flow: user selects plan → openCheckout() → Paddle handles payment →
 * webhook creates user on backend.
 */

interface PaddleCheckoutParams {
  planId: string;
  email?: string;
}

export const PaddleService = {
  /**
   * Open Paddle checkout overlay.
   * Stub: logs to console. Replace with Paddle.Checkout.open() call.
   */
  openCheckout(params: PaddleCheckoutParams): void {
    console.log("[Paddle] Opening checkout (stub)", params);
    // TODO: Replace with real Paddle.js integration
    // Paddle.Checkout.open({
    //   product: params.planId,
    //   email: params.email,
    //   successCallback: (data) => { ... },
    //   closeCallback: () => { ... },
    // });
  },
};
