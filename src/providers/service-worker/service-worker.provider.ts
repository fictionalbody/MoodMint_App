import React, { useEffect } from "react";

import { baseAPI } from "@/core/api";

const PUBLIC_VAPID_KEY = import.meta.env.VITE_VAPID_KEY;

export const ServiceWorkerProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  useEffect(() => {
    if (!validateEnvironment()) return;

    initializeServiceWorker().catch((err) =>
      console.error("Service worker initialization error:", err)
    );
  }, []);

  return children;
};

function validateEnvironment(): boolean {
  if (!("serviceWorker" in navigator)) {
    console.warn("Service workers are not supported in this browser.");
    return false;
  }

  // if (!("pushManager" in navigator)) {
  //   console.warn("PushManager is not supported in this browser.");
  //   return false;
  // }

  if (!PUBLIC_VAPID_KEY) {
    console.error("PUBLIC_VAPID_KEY is not defined.");
    return false;
  }

  return true;
}

async function initializeServiceWorker(): Promise<void> {
  const serviceWorkerReg = await waitForServiceWorker();

  const result = await getOrCreateSubscription(serviceWorkerReg);
  if (result && result.newlyCreated) {
    await sendSubscriptionToServer(result.subscription);
  }
}

async function waitForServiceWorker(): Promise<ServiceWorkerRegistration> {
  return Promise.race([
    navigator.serviceWorker.ready,
    new Promise<ServiceWorkerRegistration>((_, reject) =>
      setTimeout(() => reject(new Error("Service worker ready timeout")), 10000)
    ),
  ]);
}

async function getOrCreateSubscription(
  serviceWorkerReg: ServiceWorkerRegistration
): Promise<{ subscription: PushSubscription; newlyCreated: boolean } | null> {
  try {
    const existingSub = await serviceWorkerReg.pushManager.getSubscription();
    if (existingSub) {
      return { subscription: existingSub, newlyCreated: false };
    }

    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("Push notification permission not granted.");
      return null;
    }

    const newSub = await serviceWorkerReg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY),
    });
    return { subscription: newSub, newlyCreated: true };
  } catch (error) {
    console.error("Error during subscription:", error);
    return null;
  }
}

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

async function sendSubscriptionToServer(
  subscription: PushSubscription
): Promise<void> {
  const json = subscription.toJSON();
  if (!json.keys) throw new Error("PushSubscription keys missing");

  await baseAPI.pushSubscribe({
    endpoint: subscription.endpoint,
    expirationTime: subscription.expirationTime || undefined,
    keys: {
      p256dh: json.keys.p256dh,
      auth: json.keys.auth,
    },
  });
}
