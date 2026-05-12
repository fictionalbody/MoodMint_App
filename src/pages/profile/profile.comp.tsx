import { BellFilled, BellOutlined } from "@ant-design/icons";
import { Button, Divider, Flex, Typography } from "antd";
import React, { useEffect, useState } from "react";

import { APP_URLS } from "@/configs";
import { authMutations } from "@/core/shared/auth";
import { baseAPI } from "@/core/api";
import { useNavigate } from "react-router-dom";
import { SubscriptionSection } from "./components";
import { useStyles } from "./profile.page.styles";

const { Text } = Typography;

export const ProfilePage: React.FC = () => {
  const classes = useStyles();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const navigate = useNavigate();
  const { isSuccess: logoutIsSuccess, mutate: logoutMutation } =
    authMutations.useLogoutMutation();

  useEffect(() => {
    logoutIsSuccess && navigate(APP_URLS.login);
  }, [logoutIsSuccess]);

  useEffect(() => {
    checkSubscriptionStatus();
  }, []);

  const checkSubscriptionStatus = async () => {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) return;
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    setIsSubscribed(!!sub);
  };

  const toggleNotificationSubscription = async () => {
    const reg = await navigator.serviceWorker.ready;
    const existing = await reg.pushManager.getSubscription();

    if (existing) {
      await existing.unsubscribe();
      setIsSubscribed(false);
    } else {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        return console.warn("Permission not granted");
      }

      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          import.meta.env.VITE_VAPID_KEY!,
        ),
      });

      setIsSubscribed(true);

      try {
        await baseAPI.pushSubscribe({
          endpoint: sub.endpoint,
          expirationTime: sub.expirationTime || undefined,
          keys: sub.toJSON().keys!,
        });
      } catch (err) {
        console.warn("Subscribing on server failed", err);
      }
    }
  };

  return (
    <div>
      <Divider>
        <Text type="secondary" className={classes.dividerLabel}>
          Subscription
        </Text>
      </Divider>
      <SubscriptionSection />
      <Divider>
        <Text type="secondary" className={classes.dividerLabel}>
          Notifications
        </Text>
      </Divider>
      <Flex justify="center" gap={16}>
        <Button
          icon={isSubscribed ? <BellFilled /> : <BellOutlined />}
          onClick={toggleNotificationSubscription}
        >
          {isSubscribed ? "Disable Notifications" : "Enable Notifications"}
        </Button>
      </Flex>
      <Divider>
        <Text type="secondary" className={classes.dividerLabel}>
          Session
        </Text>
      </Divider>
      <Flex justify="center" gap={16}>
        <Button onClick={() => logoutMutation()} danger>
          Logout
        </Button>
      </Flex>
    </div>
  );
};

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  return new Uint8Array([...rawData].map((char) => char.charCodeAt(0)));
}
