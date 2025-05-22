import { Button, Drawer, Flex, Tooltip, message } from "antd";
import { CopyOutlined, GlobalOutlined } from "@ant-design/icons";
import {
  FacebookIcon,
  FacebookShareButton,
  TelegramIcon,
  TelegramShareButton,
  ThreadsIcon,
  ThreadsShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";

import { useStyles } from "./share-panel.comp.styles";

interface SharePanelProps {
  open: boolean;
  onClose: () => void;
  prediction: string;
  date: string;
  url: string;
}

const getSharedMessage = (prediction: string, date: string) =>
  `🌘 MoodPhant whispered to me: ${prediction}\n🗓️ ${date}\n🔗 Follow the sign:`;

const getSharedThreadsMessage = (
  prediction: string,
  date: string,
  url: string
) =>
  `MoodPhant whispered to me: ${prediction}\n${date}\nFollow the sign: ${url}`;
const getSharedTelegramMessage = (prediction: string, date: string) => {
  return "🌘 MoodPhant whispered to me: " + prediction + `\n🗓️ ${date}`;
};
const getSharedFacebookMessage = (prediction: string) => {
  return `MoodPhant whispered to me: ${prediction} \n#MoodPhant`;
};

export const SharePanel: React.FC<SharePanelProps> = ({
  open,
  onClose,
  prediction,
  url,
  date,
}) => {
  const classes = useStyles();

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Prediction",
          text: prediction,
          url,
        });
      } catch {
        message.warning("Sharing cancelled");
      }
    } else {
      message.info("Web Share API is not supported");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${prediction}\nFollow the sign: ${url}`
      );
      message.success("Copied to clipboard");
    } catch {
      message.error("Failed to copy");
    }
  };

  return (
    <Drawer
      title="Share"
      placement="bottom"
      onClose={onClose}
      open={open}
      height={157}
      className={classes.root}
    >
      <Flex gap="large" wrap={false} className={classes.inner} align="center">
        <Tooltip title="Twitter">
          <TwitterShareButton
            url={url}
            title={getSharedMessage(prediction, date)}
          >
            <TwitterIcon size={40} round />
          </TwitterShareButton>
        </Tooltip>

        <Tooltip title="Facebook">
          <FacebookShareButton
            url={url}
            hashtag={getSharedFacebookMessage(prediction)}
          >
            <FacebookIcon size={40} round />
          </FacebookShareButton>
        </Tooltip>

        <Tooltip title="Threads">
          <ThreadsShareButton
            url={url}
            title={getSharedThreadsMessage(prediction, date, url)}
          >
            <ThreadsIcon size={40} round />
          </ThreadsShareButton>
        </Tooltip>

        <Tooltip title="WhatsApp">
          <WhatsappShareButton
            url={url}
            title={getSharedMessage(prediction, date)}
          >
            <WhatsappIcon size={40} round />
          </WhatsappShareButton>
        </Tooltip>

        <Tooltip title="Telegram">
          <TelegramShareButton
            url={url}
            title={getSharedTelegramMessage(prediction, date)}
          >
            <TelegramIcon size={40} round />
          </TelegramShareButton>
        </Tooltip>

        {/* <Tooltip title="LinkedIn">
          <LinkedinShareButton url={url} source={"asgsaggsaga afds"}>
            <LinkedinIcon size={40} round />
          </LinkedinShareButton>
        </Tooltip>

        <Tooltip title="Reddit">
          <RedditShareButton url={url} title={prediction}>
            <RedditIcon size={40} round />
          </RedditShareButton>
        </Tooltip> */}

        <Tooltip title="Native share">
          <Button
            icon={<GlobalOutlined className={classes.nativeIcon} />}
            size="large"
            shape="circle"
            onClick={handleNativeShare}
          />
        </Tooltip>

        <Tooltip title="Copy to clipboard">
          <Button
            icon={<CopyOutlined className={classes.nativeIcon} />}
            size="large"
            shape="circle"
            onClick={handleCopy}
          />
        </Tooltip>
      </Flex>
    </Drawer>
  );
};
