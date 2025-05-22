import { Button, Modal, Typography, message } from "antd";
import { useEffect, useState } from "react";

import { BalloonText } from "@/components";
import dayjs from "dayjs";
import { predictionLinkUtils } from "@/utils";
import { predictionsQueries } from "@/core/entities";
import { useStyles } from "./prediction-modal.comp.styles";

const { Title } = Typography;

function getRandomItem<T>(items: T[]) {
  const randomIndex = Math.floor(Math.random() * items.length);
  return {
    index: randomIndex,
    text: items[randomIndex],
  };
}

function getTodayDate() {
  const today = new Date();
  return today.toISOString().split("T")[0]; // формат YYYY-MM-DD
}

type TProps = {
  isOpen: boolean;
  close: () => void;
};

type Phrase = {
  index: number;
  text: string;
};

export const PredictionModal = ({ isOpen, close }: TProps) => {
  const classes = useStyles();
  const [phrase, setPhrase] = useState<null | Phrase>(null);
  const { predictions, error: predictionError } =
    predictionsQueries.usePredictionsQuery();

  useEffect(() => {
    if (predictionError) {
      message.error({ content: predictionError });
      return;
    }
    const savedData = localStorage.getItem("prediction");
    const today = getTodayDate();

    if (savedData) {
      const { date, text } = JSON.parse(savedData);

      if (date === today) {
        setPhrase(text);
        return;
      }
    }

    if (!predictions.length) return;

    let newPhrase = getRandomItem(predictions);

    if (savedData) {
      const { text: oldText } = JSON.parse(savedData);

      // Якщо випадково вибрали ту саму фразу — вибираємо ще раз
      while (newPhrase === oldText && predictions.length > 1) {
        newPhrase = getRandomItem(predictions);
      }
    }

    setPhrase(newPhrase);
    localStorage.setItem(
      "prediction",
      JSON.stringify({ date: today, text: newPhrase })
    );
  }, [predictions]);

  const onClose = () => {
    close();
  };

  const onShare = () => {
    if (!phrase) {
      message.error("No phrase to share");
      return;
    }
    const url = predictionLinkUtils.createUrl(
      phrase.index,
      dayjs().format("MMMM D, YYYY")
    );

    const baseUrl = new URL(url, location.origin);
    baseUrl.searchParams.set("type", "share");

    window.open(baseUrl.toString(), "_blank");
  };

  return (
    <Modal
      open={isOpen}
      footer={null}
      closable={false}
      centered
      onCancel={onClose}
      wrapClassName={classes.modalContent}
    >
      <Title className="title" level={2}>
        Your floating daily
      </Title>
      {phrase && <BalloonText phrase={phrase?.text} />}
      <div className={classes.actions}>
        <Button type="primary" onClick={onClose}>
          CLOSE
        </Button>
        <Button type="primary" onClick={onShare} disabled={!phrase}>
          SHARE
        </Button>
      </div>
    </Modal>
  );
};
