import { Card, Flex, Space, Typography } from "antd";

import { CheckCircleFilled } from "@ant-design/icons";
import dayjs from "dayjs";
import { generalStores } from "@/core/shared/general";
import { moodsQueries } from "@/core/entities/mood";
import { predictionStores } from "@/core/entities";
import { useMemo } from "react";
import { useStyles } from "./tasks-today.comp.styles";

const { Title, Text } = Typography;

const moodParams = {
  from: dayjs().startOf("day").toISOString(),
};

export const TasksToday = () => {
  const classes = useStyles();
  const { data: moods, isSuccess: isSuccessMood } =
    moodsQueries.useMoodsQuery(moodParams);
  const { isVisitedToday, togglePrediction } =
    predictionStores.usePredictionVisitStore();
  const { setDate: setEstimationDate } =
    generalStores.useEstimationManageStore();

  const tasks = useMemo(() => {
    const isMoodDone = isSuccessMood && !!moods.total;
    const isForecastDone = isVisitedToday;

    return [
      {
        key: "mood",
        label: "track your mood",
        done: isMoodDone,
        action: () => {
          setEstimationDate(dayjs().startOf("day").toISOString());
        },
      },
      {
        key: "forecast",
        label: "check your forecast",
        done: isForecastDone,
        action: togglePrediction,
      },
      //   { key: "test", label: "take a new test", done: isTestDone },
    ];
  }, [isSuccessMood, moods?.total, isVisitedToday]);

  return (
    <Flex gap="large" justify="center" align="center">
      <img
        className={classes.tasksImg}
        src="/elephant-stickers/casual.webp"
        alt="Elephant"
      />
      <Card className={classes.card}>
        <Title level={5}>Tasks for today</Title>
        <Flex gap="small" align="flex-start" vertical>
          {tasks.map((step, index) => (
            <Space
              key={index}
              onClick={step.action}
              className={classes.tasksItem}
            >
              {step.done ? (
                <CheckCircleFilled className={classes.done} />
              ) : (
                <div className={classes.notDone} />
              )}
              <Text>{step.label}</Text>
            </Space>
          ))}
        </Flex>
      </Card>
    </Flex>
  );
};
