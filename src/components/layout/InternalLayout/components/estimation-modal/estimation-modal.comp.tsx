import { Button, Card, Col, Modal, Row, Spin, Typography } from "antd";
import dayjs from "dayjs";
import { useState, useEffect } from "react";

import { useStyles } from "./estimation-modal.comp.styles";
import { TProps, TStep } from "./estimation-modal.comp.types";
import {
  useEmotionsEstimation,
  useFeelingsEstimation,
  useMoodEstimation,
  useThoughtEstimation,
} from "./hooks";
import {
  EmotionCard,
  FeelingsCard,
  MoodResult,
  MoodSelect,
  ThoughtCard,
} from "./components";
import { ESTIMATION_STEPS } from "./estimation-modal.comp.const";
import { ImprintLogoIcon } from "@/icons";
import { LoadingOutlined } from "@ant-design/icons";
import { CareTipCategoryItem } from "./care-tips";
import { useEstimationApply } from "./useEstimationApply";

const { Title, Text } = Typography;
const today = dayjs().startOf("day");

type CareTip = CareTipCategoryItem & { messageIndex: number };
export const EstimationModal: React.FC<TProps> = ({ isOpen, onClose }) => {
  const classes = useStyles();

  const [step, setStep] = useState<TStep | null>(null);
  const [tip, setTip] = useState<CareTip | null>(null);

  const {
    existMoods,
    isPendingMoodMutation,
    isLoadingExistMoods,
    isSuccessMoodMutation,
    isSuccessExistMoods,
    isCalculatedRating,
    rating,
    saveMood,
  } = useMoodEstimation();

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
  } = useEmotionsEstimation();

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
  } = useFeelingsEstimation();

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
  } = useThoughtEstimation();

  const handleOnClose = () => {
    onClose?.();
  };
  useEffect(() => {
    if (!isSuccessExistMoods) return;
    const hasTodayMood = !!existMoods?.moods?.some((mood) => {
      const moodDate = dayjs(mood.createdAt).startOf("day");
      return moodDate.isSame(today);
    });
    if (hasTodayMood && step !== "full") {
      setStep("full");
    } else if (!hasTodayMood && step !== "init") {
      setStep("init");
    }
  }, [isSuccessExistMoods, existMoods?.moods]);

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
    rating: Number(rating),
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

  const renderStep = () => {
    switch (step) {
      case "init":
        return (
          <Spin
            spinning={
              isPendingMoodMutation ||
              isLoadingExistMoods ||
              isSuccessMoodMutation
            }
            indicator={<LoadingOutlined spin />}
            size="large"
          >
            <MoodSelect saveMood={(rating) => saveMood(rating)} />
          </Spin>
        );
      case "full":
        return (
          <Row gutter={[18, 18]}>
            <Col span={24}>
              <Button onClick={onClose} type="link">
                {"<"} Back
              </Button>
            </Col>
            <Col span={24}>
              <MoodResult
                rating={Number(rating)}
                isCalculatedRating={isCalculatedRating}
              />
            </Col>
            <Col span={24}>
              <EmotionCard
                emotions={emotions}
                selectedEmotions={selectedEmotions}
                toggleEmotion={toggleEmotion}
                loading={isEmotionsLoading || isFullSuccessEmotions}
                className={classes.baseCard}
              />
            </Col>
            <Col span={24}>
              <FeelingsCard
                feelings={feelings}
                selectedFeelings={selectedFeelings}
                toggleFeeling={toggleFeeling}
                loading={isFeelingsLoading || isFullSuccessFeeling}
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
        );
      case "result":
        return (
          <div className={classes.estimationResult}>
            <div className={classes.resultSteps}>
              <ImprintLogoIcon className={`${classes.resultStep} mood1`} />
              <ImprintLogoIcon className={`${classes.resultStep} mood2`} />
              <ImprintLogoIcon className={`${classes.resultStep} mood3`} />
              <ImprintLogoIcon className={`${classes.resultStep} mood4`} />
              <ImprintLogoIcon className={`${classes.resultStep} mood5`} />
            </div>
            <Card className={classes.resultCard}>
              <Title className={classes.resultCardTitle} level={3}>
                Care tip today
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
      open={isOpen}
      footer={null}
      closable={false}
      onCancel={handleOnClose}
      className={`${classes.root} ${step}`}
      wrapClassName={`${classes.rootWrap} ${step}`}
      centered={step === ESTIMATION_STEPS.result}
    >
      {renderStep()}
    </Modal>
  );
};
