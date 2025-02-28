import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Col, Flex, Row, Timeline, Typography } from "antd";
import { ThoughtForm } from "../ThoughtForm";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useUserPeriodThoughtsList } from "./Thoughts.hooks";
import dayjs from "dayjs";
import { useStyles } from "./Thoughts.styles";
import { useUserTodayThoughtQuery } from "@/__generated__/graphql";
import { APP_URLS, dateFormats } from "@/configs";
import { Link } from "react-router-dom";
const { Text } = Typography;
type TTypeThoughtFrom = "new" | "edit" | null;

export const Thoughts = () => {
  const classes = useStyles();
  const [typeThoughtFrom, setTypeThoughtFrom] =
    useState<TTypeThoughtFrom>(null);

  const { thoughts: thoughtsList, refetch: refetchThoughts } =
    useUserPeriodThoughtsList(dayjs().startOf("week").toDate());
  const {
    data: todayThought,
    called: calledTodayThought,
    refetch: refetchTodayThought,
  } = useUserTodayThoughtQuery();

  const openThougthForm = (type: TTypeThoughtFrom) => {
    setTypeThoughtFrom(type);
  };
  const onSubmitThoughtForm = () => {
    refetchThoughts();
    refetchTodayThought();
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
                  thoughtId={
                    typeThoughtFrom === "edit"
                      ? todayThought?.userTodayThought.id
                      : undefined
                  }
                />
              ) : (
                <Card actions={actions} style={{ minWidth: 300 }}>
                  {calledTodayThought && !todayThought?.userTodayThought ? (
                    "NO thougth"
                  ) : (
                    <>
                      <Card.Meta
                        avatar={<Text style={{ fontSize: 36 }}>💡</Text>}
                        title={todayThought?.userTodayThought.title}
                        description={`Appeared: ${dayjs(
                          todayThought?.userTodayThought.appearedAt
                        ).format(dateFormats.date)}`}
                      />
                    </>
                  )}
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
