import { Button, Card, Col, Row, Spin, Typography } from "antd";
import {
  EmotionCard,
  FeelingsCard,
  MoodResult,
  MoodSelect,
  ThoughtCard,
} from "./components";
import { TProps, TStep } from "./estimation-modal.comp.types";
import { useEffect, useState } from "react";
import {
  useEmotionsEstimation,
  useFeelingsEstimation,
  useMoodEstimation,
  useThoughtEstimation,
} from "./hooks";

import { CareTipCategoryItem } from "./care-tips";
import { ESTIMATION_STEPS } from "./estimation-modal.comp.const";
import { ImprintLogoIcon } from "@/icons";
import { LoadingOutlined } from "@ant-design/icons";
import { Modal } from "@/components";
import clsx from "clsx";
import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";
import { useEstimationApply } from "./useEstimationApply";
import { useStyles } from "./estimation-modal.comp.styles";

const { Title, Text } = Typography;

type CareTip = CareTipCategoryItem & { messageIndex: number };
export const EstimationModal: React.FC<TProps> = ({ isOpen, onClose }) => {
  const { date: estimationDate } = generalStores.useEstimationManageStore();
  const classes = useStyles();
  const [step, setStep] = useState<TStep | null>(null);
  const [tip, setTip] = useState<CareTip | null>(null);

  const {
    existMoods,
    isPendingMoodMutation,
    isLoadingExistMoods,
    isSuccessMoodMutation,
    isSuccessExistMoods,
    isPendingMoodUpdMutation,
    isSuccessMoodUpdMutation,
    saveMood,
    resetMoodUpd,
    resetMood,
  } = useMoodEstimation();

  const isExistMood = !!existMoods?.moods[0];

  const {
    emotions = [],
    selectedEmotions,
    toggleEmotion,
    isLoadingExistEmotions,
    existEmotions,
    isSuccessExistEmotions,
    isPendingEmotions,
    mutateEmotions,
    mutateUpdateEmotions,
    isPendingUpdateEmotions,
    isSuccessEmotions,
    isSuccessUpdateEmotions,
  } = useEmotionsEstimation(isExistMood);

  const {
    feelings = [],
    selectedFeelings,
    toggleFeeling,
    isLoadingExistFeelings,
    existFeelings,
    isSuccessExistFeelings,
    isPendingFeelings,
    mutateFeelings,
    mutateUpdateFeelings,
    isPendingUpdateFeelings,
    isSuccessFeelings,
    isSuccessUpdateFeelings,
  } = useFeelingsEstimation(isExistMood);

  const {
    thought,
    onChangeThought,
    existThoughts,
    isSuccessExistThought,
    loadingThoughtMutation,
    thoughtMutation,
    loadingUpdThoughtMutation,
    updThoughtMutation,
    isSuccessThoughtMutation,
    isSuccessUpdThoughtMutation,
  } = useThoughtEstimation(isExistMood);

  useEffect(() => {
    if (!isSuccessExistMoods || !estimationDate) return;
    const isExistMood = !!existMoods?.moods?.some((mood) => {
      const moodDate = dayjs(mood.createdAt).startOf("day");
      return moodDate.isSame(estimationDate, "day");
    });
    if (isExistMood && step !== "full") {
      setStep("full");
    } else if (!isExistMood && step !== "init") {
      setStep("init");
    }
  }, [isSuccessExistMoods, existMoods?.moods, estimationDate]);

  const { handleApply } = useEstimationApply({
    isSuccessExistEmotions,
    isSuccessExistFeelings,
    isSuccessExistThought,
    existEmotions: existEmotions?.emotions,
    selectedEmotions,
    emotions,
    mutateEmotions,
    mutateUpdateEmotions,
    existFeelings: existFeelings?.feelings,
    selectedFeelings,
    feelings,
    mutateFeelings,
    mutateUpdateFeelings,
    existThoughts,
    thought,
    thoughtMutation,
    updThoughtMutation,
    rating: existMoods?.moods[0]?.rating ?? 0,
    setTip,
    setStep,
  });

  const isEmotionsLoading =
    isLoadingExistEmotions || isPendingEmotions || isPendingUpdateEmotions;
  const isFullSuccessEmotions = isSuccessEmotions || isSuccessUpdateEmotions;

  const isFeelingsLoading =
    isLoadingExistFeelings || isPendingFeelings || isPendingUpdateFeelings;
  const isFullSuccessFeeling = isSuccessFeelings || isSuccessUpdateFeelings;

  const isThoughtsLoading = loadingThoughtMutation || loadingUpdThoughtMutation;
  const isFullSuccessThoughts =
    isSuccessThoughtMutation || isSuccessUpdThoughtMutation;

  const isApplyLoading =
    isEmotionsLoading || isFeelingsLoading || isThoughtsLoading;
  const isApplyDisabled = isApplyLoading;

  const onEditMood = () => {
    setStep("init");
    resetMoodUpd();
    resetMood();
  };

  const renderStep = () => {
    switch (step) {
      case "init":
        return (
          <Spin
            spinning={
              isPendingMoodMutation ||
              isLoadingExistMoods ||
              isSuccessMoodMutation ||
              isPendingMoodUpdMutation ||
              isSuccessMoodUpdMutation
            }
            indicator={<LoadingOutlined spin />}
            size="large"
          >
            <MoodSelect saveMood={(rating) => saveMood(rating)} />
          </Spin>
        );
      case "full":
        return (
          <div className={classes.fullStep}>
            <Spin
              spinning={
                isLoadingExistMoods ||
                isEmotionsLoading ||
                isFullSuccessEmotions ||
                isFeelingsLoading ||
                isFullSuccessFeeling ||
                isThoughtsLoading ||
                isFullSuccessThoughts
              }
              indicator={<LoadingOutlined spin />}
              size="large"
              fullscreen
            />
            <Row gutter={[18, 18]}>
              <Col span={24}>
                <Button onClick={onClose} type="link">
                  {"<"} Back
                </Button>
              </Col>
              {
                <Col span={24}>
                  <MoodResult
                    rating={existMoods?.moods[0]?.rating}
                    action={onEditMood}
                    // isLoading={isLoadingExistMoods}
                  />
                </Col>
              }
              <Col span={24}>
                <EmotionCard
                  emotions={emotions}
                  selectedEmotions={selectedEmotions}
                  toggleEmotion={toggleEmotion}
                  // loading={isEmotionsLoading || isFullSuccessEmotions}
                  className={classes.baseCard}
                />
              </Col>
              <Col span={24}>
                <FeelingsCard
                  feelings={feelings}
                  selectedFeelings={selectedFeelings}
                  toggleFeeling={toggleFeeling}
                  // loading={isFeelingsLoading || isFullSuccessFeeling}
                  className={classes.baseCard}
                />
              </Col>
              <Col span={24}>
                <ThoughtCard
                  value={thought.content}
                  onChange={onChangeThought}
                  disabled={isThoughtsLoading || isFullSuccessThoughts}
                  className={classes.baseCard}
                />
              </Col>

              <div className={classes.wrapApplyBtn}>
                <Button
                  className={classes.applyBtn}
                  type="primary"
                  size="large"
                  onClick={handleApply}
                  block
                  loading={isApplyLoading}
                  disabled={isApplyDisabled}
                >
                  APPLY
                </Button>
              </div>
            </Row>
          </div>
        );
      case "result":
        return (
          <div>
            <div className={classes.resultSteps}>
              <ImprintLogoIcon className={`${classes.resultStep} mood1`} />
              <ImprintLogoIcon className={`${classes.resultStep} mood2`} />
              <ImprintLogoIcon className={`${classes.resultStep} mood3`} />
              <ImprintLogoIcon className={`${classes.resultStep} mood4`} />
              <ImprintLogoIcon className={`${classes.resultStep} mood5`} />
            </div>
            <Card className={classes.resultCard}>
              <Title className={classes.resultCardTitle} level={3}>
                Care tip
              </Title>
              <Text>{tip?.messages[tip.messageIndex]}</Text>
              <Button
                className={classes.resultCardBtn}
                type="primary"
                size="large"
                onClick={onClose}
                block
              >
                DONE
              </Button>
            </Card>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      classNameOverlay={clsx(
        classes.modalOverlay,
        step && ESTIMATION_STEPS[step]
      )}
    >
      {renderStep()}
    </Modal>
  );
};
