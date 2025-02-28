import {
  Button,
  DatePicker,
  Flex,
  Form,
  Input,
  message,
  Typography,
} from "antd";
import { TThoughtForm, TThoughtFormProps } from "./ThoughtForm.types";
import { useEffect, useMemo, useState } from "react";

import { EditorMdAntFormItem } from "@/components";
import { dateFormats } from "@/configs";
import dayjs from "dayjs";
import { loginFormFields } from "./ThoughtForm.constants";
import {
  useThoughtByIdQuery,
  useThoughtMutation,
  useUpdThoughtMutation,
} from "@/__generated__/graphql";

const { Title, Text } = Typography;
const savingThoughtKeyMessage = "savingThought";

export const ThoughtForm: React.FC<TThoughtFormProps> = ({
  onFinish,
  onCancel,
  error,
  thoughtId,
}) => {
  const [form] = Form.useForm<TThoughtForm>();
  const title = Form.useWatch("title", form);

  const [today] = useState(dayjs());
  const [initialValues] = useState<TThoughtForm>({
    date: today,
    title: `New Title`,
    content: "",
  });

  const [thoughtMutation, { loading: loadingThoughtMutation }] =
    useThoughtMutation();
  const [updThoughtMutation, { loading: loadingPpdThoughtMutation }] =
    useUpdThoughtMutation();

  const variablesThoughtById = useMemo(
    () => (thoughtId ? { thoughtByIdId: thoughtId } : undefined),
    [thoughtId]
  );

  const { data: thought } = useThoughtByIdQuery({
    variables: variablesThoughtById,
    skip: !variablesThoughtById,
  });

  useEffect(() => {
    if (thoughtId && thought) {
      form.setFieldsValue({
        date: dayjs(thought.thoughtById.appearedAt),
        title: thought.thoughtById.title,
        content: thought.thoughtById.content,
      });
    }
  }, [thought, form]);

  const onSubmitForm = async (thought: TThoughtForm) => {
    const formDate = thought.date.toDate();

    message.open({
      type: "loading",
      key: savingThoughtKeyMessage,
      content: "In progress...",
      duration: 0,
    });

    try {
      if (thoughtId) {
        await updThoughtMutation({
          variables: {
            thought: {
              id: thoughtId,
              content: thought.content,
              date: formDate,
              title: thought.title,
            },
          },
        });
      } else {
        await thoughtMutation({
          variables: {
            thought: {
              content: thought.content,
              date: formDate,
              title: thought.title,
            },
          },
        });
      }
      message.open({
        type: "success",
        content: "Saved.",
      });

      onFinish(thought);
    } catch (err: any) {
      message.open({
        type: "error",
        content: err?.message,
      });
    } finally {
      message.destroy(savingThoughtKeyMessage);
    }
  };

  return (
    <div className="">
      <Form<TThoughtForm>
        form={form}
        name="thought"
        initialValues={initialValues}
        onFinish={onSubmitForm}
      >
        <Form.Item<TThoughtForm> {...loginFormFields.id}>
          <Input type="hidden" />
        </Form.Item>
        <Form.Item<TThoughtForm> {...loginFormFields.title}>
          <Title
            editable={{
              onChange: (value) => {
                form.setFieldValue("title", value);
              },
            }}
            level={4}
            style={{ width: "100%", margin: 0 }}
          >
            {title}
          </Title>
        </Form.Item>
        <Flex gap="middle" justify="flex-start" align="center">
          <Form.Item<TThoughtForm> {...loginFormFields.date}>
            <DatePicker
              size="middle"
              placeholder="Select Date"
              format={dateFormats.date}
              value
              onChange={(date, dateString) => {
                console.log(date, dateString);
                // setThoughtDate(date);
              }}
            />
          </Form.Item>
          {/* <Form.Item<TThoughtForm> {...loginFormFields.isAssignedToMood}>
            <Switch />
          </Form.Item> */}
        </Flex>

        <Form.Item<TThoughtForm> {...loginFormFields.content}>
          <EditorMdAntFormItem />
        </Form.Item>
        {error && (
          <Form.Item>
            <Text type="danger">{error}</Text>
          </Form.Item>
        )}
        <Form.Item>
          <Flex gap="small" justify="center">
            {onCancel && (
              <Button size="large" type="text" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              disabled={loadingThoughtMutation || loadingPpdThoughtMutation}
            >
              Remember It
            </Button>
          </Flex>
        </Form.Item>
      </Form>
    </div>
  );
};
