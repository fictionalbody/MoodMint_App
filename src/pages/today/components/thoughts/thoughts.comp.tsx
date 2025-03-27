import { APP_URLS, dateFormats } from "@/configs";
import { AnimatePresence, motion } from "framer-motion";
import { Button, Card, Col, Flex, Row, Timeline, Typography } from "antd";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { useContext, useEffect, useMemo, useState } from "react";

import { IntitTourContext } from "../../providers";
import { Link } from "react-router-dom";
import { TDefalutThoughtForm } from "../thought-form/thought-form.comp.types";
import { ThoughtForm } from "../thought-form";
import dayjs from "dayjs";
import { useStyles } from "./thoughts.comp.styles";
import { useThoughtsWithToday } from "./thoughts.comp.hooks";

const { Text } = Typography;
type TTypeThoughtFrom = "new" | "edit" | null;

const DEFAULT_VALUES_THOUGHT_FORM: TDefalutThoughtForm = {
  title: "New Title",
  content: "",
  date: dayjs(),
};

const tourId = "thoughtTour";

export const Thoughts = () => {
  const tourCtx = useContext(IntitTourContext);
  const classes = useStyles();
  const [typeThoughtFrom, setTypeThoughtFrom] =
    useState<TTypeThoughtFrom>(null);
  const {
    todayThought,
    thoughts: thoughtsList,
    isLoading: isLoadingthoughts,
    isFetched,
  } = useThoughtsWithToday(dayjs().startOf("week").toISOString());
  useEffect(() => {
    if (!tourCtx || !isFetched) return;
    !thoughtsList.length && tourCtx.addStep("thought", tourId);
  }, [tourCtx, thoughtsList]);
  const defaultValuesThoughtForm: TDefalutThoughtForm | undefined =
    useMemo(() => {
      if (todayThought && typeThoughtFrom === "edit") {
        return {
          id: todayThought.id,
          title: todayThought.title,
          content: todayThought.content,
          date: dayjs(todayThought.appearedAt),
        };
      }

      return DEFAULT_VALUES_THOUGHT_FORM;
    }, [todayThought, typeThoughtFrom]);

  const openThougthForm = (type: TTypeThoughtFrom) => {
    setTypeThoughtFrom(type);
  };
  const onSubmitThoughtForm = () => {
    setTypeThoughtFrom(null);
  };
  const onCancelThoughtForm = () => {
    setTypeThoughtFrom(null);
  };
  const actions = useMemo(() => {
    const preparedActions = [
      <PlusOutlined
        key="plus"
        style={{ fontSize: "16px" }}
        onClick={() => openThougthForm("new")}
      />,
    ];
    todayThought &&
      preparedActions.push(
        <EditOutlined
          key="edit"
          style={{ fontSize: "16px" }}
          onClick={() => openThougthForm("edit")}
        />
      );

    return preparedActions;
  }, [openThougthForm, todayThought]);

  const isTodayThought = isFetched && todayThought;
  return (
    <div className="">
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <AnimatePresence mode="wait">
            <motion.div
              key={!!typeThoughtFrom ? "first" : "second"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {!!typeThoughtFrom ? (
                <ThoughtForm
                  onFinish={onSubmitThoughtForm}
                  onCancel={onCancelThoughtForm}
                  defaultValues={defaultValuesThoughtForm}
                />
              ) : (
                <Card actions={actions} loading={isLoadingthoughts} id={tourId}>
                  <Card.Meta
                    avatar={
                      <Text style={{ fontSize: 36 }}>
                        {isTodayThought ? "💡" : "🤔"}
                      </Text>
                    }
                    title={
                      isTodayThought
                        ? todayThought?.title
                        : "No thought for today yet."
                    }
                    description={
                      todayThought?.appearedAt
                        ? `Appeared: ${dayjs(todayThought.appearedAt).format(
                            dateFormats.date
                          )}`
                        : "Add one!"
                    }
                  />
                </Card>
              )}
            </motion.div>
          </AnimatePresence>
        </Col>
        <Col span={24} style={{ paddingTop: 18 }}>
          <Timeline
            className={classes.timeline}
            mode="alternate"
            items={thoughtsList}
          />
        </Col>
      </Row>
      <Flex justify="center">
        <Link to={APP_URLS.thoughts}>
          <Button color="default" variant="link">
            View All Thoughts
          </Button>
        </Link>
      </Flex>
    </div>
  );
};
