import {
  Button,
  DatePicker,
  Flex,
  Form,
  Input,
  Typography,
  message,
} from "antd";
import { TThoughtForm, TThoughtFormProps } from "./thought-form.comp.types";

import { EditorMdAntFormItem } from "@/components";
import { dateFormats } from "@/configs";
import dayjs from "dayjs";
import { loginFormFields } from "./thought-form.comp.const";
import { thoughtsMutations } from "@/core/entities/thoughts";
import { useEffect } from "react";

const { Title, Text } = Typography;
const savingThoughtKeyMessage = "savingThought";

export const ThoughtForm: React.FC<TThoughtFormProps> = ({
  onFinish,
  onCancel,
  error,
  defaultValues,
}) => {
  console.log("defaultValues", defaultValues);
  const [form] = Form.useForm<TThoughtForm>();
  const title = Form.useWatch("title", form);
  const {
    isSuccess: isSuccessThoughtMutation,
    isPending: loadingThoughtMutation,
    mutate: thoughtMutation,
  } = thoughtsMutations.useThoughtMutation();
  const {
    isSuccess: isSuccessUpdThoughtMutation,
    isPending: loadingUpdThoughtMutation,
    mutate: updThoughtMutation,
  } = thoughtsMutations.useThoughtUpdMutation();

  useEffect(() => {
    form.setFieldsValue({
      content: "",
      title: "",
      date: dayjs(),
      ...defaultValues,
    });
  }, [defaultValues]);

  useEffect(() => {
    if (loadingThoughtMutation || loadingUpdThoughtMutation)
      message.open({
        type: "loading",
        key: savingThoughtKeyMessage,
        content: "In progress...",
        duration: 0,
      });

    if (!loadingThoughtMutation && !loadingUpdThoughtMutation)
      message.destroy(savingThoughtKeyMessage);
  }, [loadingThoughtMutation, loadingUpdThoughtMutation]);

  useEffect(() => {
    if (isSuccessThoughtMutation || isSuccessUpdThoughtMutation) {
      message.open({
        type: "success",
        content: "Saved.",
      });
      onFinish && onFinish();
    }
  }, [isSuccessThoughtMutation, isSuccessUpdThoughtMutation]);

  const onSubmitForm = async (thought: TThoughtForm) => {
    const formDate = thought.date.toDate();

    if (thought.id) {
      await updThoughtMutation({
        id: thought.id,
        thought: {
          content: thought.content,
          appearedAt: formDate.toISOString(),
          title: thought.title,
        },
      });
    } else {
      await thoughtMutation({
        content: thought.content,
        appearedAt: formDate.toISOString(),
        title: thought.title,
      });
    }
  };

  return (
    <div className="">
      <Form<TThoughtForm>
        form={form}
        name="thought"
        initialValues={defaultValues}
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
              disabledDate={(current) => {
                const today = dayjs().endOf("day");
                const sevenDaysAgo = dayjs().subtract(7, "day").startOf("day");
                return current && (current > today || current < sevenDaysAgo);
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
              disabled={loadingThoughtMutation || loadingUpdThoughtMutation}
            >
              Remember It
            </Button>
          </Flex>
        </Form.Item>
      </Form>
    </div>
  );
};
