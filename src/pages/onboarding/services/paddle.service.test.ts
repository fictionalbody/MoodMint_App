/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { CheckoutEventNames, type PaddleEventData } from "@paddle/paddle-js";

// Captures the eventCallback registered inside initializePaddle so tests can
// simulate Paddle events without a real browser widget.
let capturedEventCallback: ((event: PaddleEventData) => void) | null = null;

// paddleMockState holds vi.fn() refs created at module evaluation time, before
// vi.mock is hoisted. The factory closure references this object, not the
// individual vi.fn() variables, to avoid TDZ errors.
const paddleMockState = {
  checkoutOpen: vi.fn(),
};

vi.mock("@paddle/paddle-js", async (importOriginal) => {
  const original = await importOriginal<typeof import("@paddle/paddle-js")>();
  return {
    ...original,
    initializePaddle: vi.fn(
      async (options: { eventCallback?: (event: PaddleEventData) => void }) => {
        capturedEventCallback = options.eventCallback ?? null;
        return {
          Checkout: { open: paddleMockState.checkoutOpen },
          PricePreview: vi.fn(),
        };
      }
    ),
  };
});

// Build a minimal PaddleEventData for a given event name.
function makeEvent(name: CheckoutEventNames): PaddleEventData {
  return { name, data: null } as unknown as PaddleEventData;
}

// Trigger a simulated Paddle event via the captured callback.
function fireEvent(name: CheckoutEventNames): void {
  if (!capturedEventCallback) throw new Error("eventCallback was never registered");
  capturedEventCallback(makeEvent(name));
}

// Wait until paddle.Checkout.open has been called — that means openCheckout
// has finished all its async setup (await getPaddle(), handler assignments) and
// is now waiting for a Paddle event. Only after this point are onCheckoutReject
// and onCheckoutComplete wired up, so it is safe to fire events.
async function waitForCheckoutOpen(): Promise<void> {
  await vi.waitFor(
    () => {
      if (!paddleMockState.checkoutOpen.mock.calls.length) {
        throw new Error("Checkout.open not yet called");
      }
    },
    { timeout: 2000 }
  );
}

const defaultParams = { priceId: "pri_test_123", email: "test@example.com" };

describe("PaddleService.openCheckout", () => {
  let PaddleService: typeof import("./paddle.service").PaddleService;

  beforeEach(async () => {
    capturedEventCallback = null;
    paddleMockState.checkoutOpen.mockReset();

    // Reset the module registry so the singletons inside paddle.service.ts
    // (paddleInstance, initPromise, onCheckoutComplete, onCheckoutReject) are
    // re-created fresh for every test.
    vi.resetModules();
    const mod = await import("./paddle.service");
    PaddleService = mod.PaddleService;
  });

  it("rejects with 'Checkout closed by user' when the overlay is closed (CHECKOUT_CLOSED)", async () => {
    const checkoutPromise = PaddleService.openCheckout(defaultParams);

    // Wait until all async setup inside openCheckout is done and handlers are wired
    await waitForCheckoutOpen();

    fireEvent(CheckoutEventNames.CHECKOUT_CLOSED);

    await expect(checkoutPromise).rejects.toThrow("Checkout closed by user");
  });

  it("allows a subsequent openCheckout call to succeed after CHECKOUT_CLOSED", async () => {
    // First attempt — user closes the overlay
    const firstPromise = PaddleService.openCheckout(defaultParams);
    await waitForCheckoutOpen();
    fireEvent(CheckoutEventNames.CHECKOUT_CLOSED);
    await expect(firstPromise).rejects.toThrow("Checkout closed by user");

    // Second attempt — user completes checkout successfully
    paddleMockState.checkoutOpen.mockReset();
    const secondPromise = PaddleService.openCheckout(defaultParams);
    await waitForCheckoutOpen();
    fireEvent(CheckoutEventNames.CHECKOUT_COMPLETED);

    const result = await secondPromise;
    expect(result.name).toBe(CheckoutEventNames.CHECKOUT_COMPLETED);
  });

  it("resolves with the event data when CHECKOUT_COMPLETED fires (regression)", async () => {
    const checkoutPromise = PaddleService.openCheckout(defaultParams);
    await waitForCheckoutOpen();

    fireEvent(CheckoutEventNames.CHECKOUT_COMPLETED);

    const result = await checkoutPromise;
    expect(result.name).toBe(CheckoutEventNames.CHECKOUT_COMPLETED);
  });

  it("opens checkout in overlay mode without a successUrl browser redirect", async () => {
    const checkoutPromise = PaddleService.openCheckout(defaultParams);
    await waitForCheckoutOpen();

    const checkoutOptions = paddleMockState.checkoutOpen.mock.calls[0][0];
    expect(checkoutOptions.settings).not.toHaveProperty("successUrl");
    expect(checkoutOptions.settings).toMatchObject({
      displayMode: "overlay",
      theme: "light",
      allowLogout: false,
    });

    fireEvent(CheckoutEventNames.CHECKOUT_COMPLETED);
    await checkoutPromise;
  });

  it("opens checkout without customer data when email is missing", async () => {
    const checkoutPromise = PaddleService.openCheckout({
      priceId: defaultParams.priceId,
    });
    await waitForCheckoutOpen();

    const checkoutOptions = paddleMockState.checkoutOpen.mock.calls[0][0];
    expect(checkoutOptions).not.toHaveProperty("customer");
    expect(checkoutOptions).not.toHaveProperty("customData");

    fireEvent(CheckoutEventNames.CHECKOUT_COMPLETED);
    await checkoutPromise;
  });

  it("second CHECKOUT_CLOSED after cleanup is a no-op (handlers are nulled out)", async () => {
    const firstPromise = PaddleService.openCheckout(defaultParams);
    await waitForCheckoutOpen();
    fireEvent(CheckoutEventNames.CHECKOUT_CLOSED);
    await expect(firstPromise).rejects.toThrow("Checkout closed by user");

    // Firing CLOSED again must not throw — onCheckoutReject has been nulled out
    expect(() => fireEvent(CheckoutEventNames.CHECKOUT_CLOSED)).not.toThrow();
  });
});
