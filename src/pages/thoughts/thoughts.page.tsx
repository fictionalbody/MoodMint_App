import {
  Button,
  Card,
  Divider,
  Flex,
  Modal,
  Skeleton,
  Space,
  Tag,
  Typography,
} from "antd";
import { useMemo, useState } from "react";

import { ThoughtForm } from "../today/components/thought-form";
import { dateFormats } from "@/configs";
import dayjs from "dayjs";
import { thoughtsQueries } from "@/core/entities/thoughts";
import { useStyles } from "./thoughts.page.styles";

const { Title, Text } = Typography;
const EMPTY_ARRAY: any[] = [];
const PAGE_SIZE = 10;
export const ThoughtsPage: React.FC = () => {
  const classes = useStyles();
  const [selectedThought, setSelectedThought] = useState<any | null>(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetching } =
    thoughtsQueries.useInfiniteThoughtsQuery({
      baseParams: {
        pageSize: PAGE_SIZE,
        sortBy: "appearedAt",
        sortOrder: "DESC",
      },
    });

  const allThoughts = useMemo(() => {
    if (!data) return EMPTY_ARRAY;
    return (
      data.pages.flatMap((page) =>
        page.thoughts.map((thought) => ({
          id: thought.id,
          date: dayjs(thought.appearedAt),
          title: thought.title,
          content: thought.content,
        }))
      ) ?? EMPTY_ARRAY
    );
  }, [data]);

  return (
    <>
      <Divider orientation="center">
        <Title level={3}>💡 Thoughts</Title>
      </Divider>
      {allThoughts.length === 0 && !isFetching && (
        <Flex align="center" vertical>
          <Title level={4} type="secondary">
            No thoughts yet
          </Title>
          <Text type="secondary">Create your first thought to see it here</Text>
        </Flex>
      )}
      <Space className={classes.cardList} size="middle" direction="vertical">
        <Skeleton loading={isFetching} active />
        {allThoughts.map((item) => (
          <Card
            loading={isFetching}
            key={item.id}
            className={classes.cardListItem}
            onClick={() => {
              setSelectedThought(item);
            }}
          >
            <Flex justify="space-between" align="center">
              <Text strong>{item.title}</Text>
              <Tag>
                {item.date.format(`${dateFormats.date} ${dateFormats.time}`)}
              </Tag>
            </Flex>
          </Card>
        ))}
      </Space>

      <Flex align="center" vertical>
        {hasNextPage ? (
          <Button
            className={classes.cardListBtn}
            type="primary"
            onClick={() => fetchNextPage()}
            loading={isFetchingNextPage}
            shape="round"
          >
            Load more
          </Button>
        ) : (
          allThoughts.length > 0 && (
            <Typography.Text type="secondary">
              🎉 All thoughts loaded
            </Typography.Text>
          )
        )}
      </Flex>

      <Modal
        className={classes.createModal}
        open={!!selectedThought}
        closeIcon={false}
        footer={null}
      >
        <ThoughtForm
          defaultValues={selectedThought}
          onFinish={() => {
            setSelectedThought(null);
          }}
          onCancel={() => {
            setSelectedThought(null);
          }}
        />
      </Modal>
    </>
  );
};
