import { BalloonText, SharePanel } from "@/components";
import { Button, Skeleton, Typography, message } from "antd";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { APP_URLS } from "@/configs";
import { ImprintIcon } from "@/icons";
import { generalHooks } from "@/core/shared/general";
import { predictionLinkUtils } from "@/utils";
import { predictionsQueries } from "@/core/entities";
import { useStyles } from "./prediction.page.styles";

const { Title, Text } = Typography;

type Content = {
  prediction: string;
  date: string;
};

export const PredictionPage = () => {
  const classes = useStyles();
  const { predictionId } = useParams<{ predictionId: string }>();
  const { type: pageType } = generalHooks.useUrlQuery<{ type: string }>();
  const [isOpenShare, setIsOpenShare] = useState(false);
  const [content, setContent] = useState<Content | null>(null);
  const { predictions, error: predictionError } =
    predictionsQueries.usePredictionsQuery();

  useEffect(() => {
    if (pageType === "share") {
      setIsOpenShare(true);
    }
  }, [pageType]);
  useEffect(() => {
    if (predictionError) {
      message.error({ content: predictionError });
      return;
    }
    if (!predictionId || !predictions.length) return;

    const decodedContent = predictionLinkUtils.decodeUrl(predictionId);
    setContent({
      prediction: predictions[decodedContent.i],
      date: decodedContent.d,
    });
  }, [predictionId, predictions]);

  const onCloseShare = () => {
    setIsOpenShare(false);
  };
  if (!content)
    return (
      <div className={classes.root}>
        <Skeleton.Image active />
      </div>
    );

  return (
    <div className={classes.root}>
      <div className={classes.photo}>
        <div className={classes.photoContent}>
          <BalloonText phrase={content?.prediction} />
        </div>
        <Link to={APP_URLS.index}>
          <div className={classes.photoTitle}>
            <ImprintIcon className="icon" />
            <Title className="title" level={3}>
              MoodPhant
            </Title>
            <Text className="text">{content.date}</Text>
          </div>
        </Link>
      </div>
      <Button onClick={() => setIsOpenShare(true)} type="primary">
        SHARE
      </Button>
      <SharePanel
        open={isOpenShare}
        prediction={content.prediction}
        date={content.date}
        url={location.origin + location.pathname}
        onClose={onCloseShare}
      />
    </div>
  );
};
