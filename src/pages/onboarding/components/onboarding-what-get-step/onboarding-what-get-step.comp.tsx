import { Alert, Button, Flex, Typography, message } from "antd";

import { APP_URLS } from "@/configs";
import { generalHooks } from "@/core/shared/general";
import { useNavigate } from "react-router-dom";

const { Title } = Typography;
interface Props {
  onComplete?: () => void;
}

export const OnboardingWhatGetStep: React.FC<Props> = ({ onComplete }) => {
  const navigate = useNavigate();
  const { isInAppBrowser } = generalHooks.useInAppBrowser();
  const continueEnd = async () => {
    if (isInAppBrowser) {
      try {
        await navigator.clipboard.writeText(location.origin);
        message.success("Copied to clipboard");
      } catch (err) {
        message.error("Failed to copy to clipboard");
      }
      return;
    }

    onComplete?.();
    navigate(APP_URLS.login);
  };
  return (
    <Flex
      align="center"
      gap={"large"}
      style={{ width: "100%", maxWidth: 400, margin: "0 auto" }}
      vertical
    >
      <Title level={3} style={{ textAlign: "center" }}>
        WHAT YOU GET
      </Title>
      <img
        src="/onboarding/steps/what-get1.webp"
        alt="What you get"
        style={{ width: "100%", maxWidth: 390 }}
      />
      <img
        src="/onboarding/steps/what-get2.webp"
        alt="What you get"
        style={{ width: "100%", maxWidth: 390 }}
      />
      <img
        src="/onboarding/steps/what-get3.webp"
        alt="What you get"
        style={{ width: "100%", maxWidth: 390 }}
      />
      <img
        src="/onboarding/steps/what-get4.webp"
        alt="What you get"
        style={{ width: "100%", maxWidth: 390 }}
      />
      {isInAppBrowser && (
        <Alert
          message="For the best experience, please copy this link and open it in your default browser (like Chrome or Safari)."
          style={{
            textAlign: "center",
            paddingTop: 18,
            paddingBottom: 18,
          }}
        />
      )}
      <Button type="primary" size="large" onClick={continueEnd} block>
        {isInAppBrowser ? "Copy link" : "Continue"}
      </Button>
    </Flex>
  );
};
