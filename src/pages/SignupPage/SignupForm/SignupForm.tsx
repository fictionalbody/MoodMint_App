import { Button, Checkbox, Form, Input, Typography } from 'antd';
import { TProps, TRegisterForm } from './SignupForm.types';
import {
  formItemLayout,
  registerFormRules,
  tailFormItemLayout,
} from './SignupForm.constants';

import { useSignupMutation } from '@/__generated__/graphql';

const { Text } = Typography;

export const SignupForm: React.FC<TProps> = ({ cbSubmit }) => {
  const [form] = Form.useForm();
  const [signupMutation, { error, loading }] = useSignupMutation();

  const onFinish = async (values: TRegisterForm) => {
    const { firstName, lastName, email, password } = values;

    const response = await signupMutation({
      variables: {
        firstName,
        lastName,
        email,
        password,
      },
    });
    response.data && cbSubmit && cbSubmit(response.data.createUser);
  };

  return (
    <Form
      {...formItemLayout}
      form={form}
      name="register"
      onFinish={onFinish}
      scrollToFirstError
    >
      <Form.Item {...registerFormRules.firstName}>
        <Input />
      </Form.Item>
      <Form.Item {...registerFormRules.lastName}>
        <Input />
      </Form.Item>
      <Form.Item {...registerFormRules.email}>
        <Input />
      </Form.Item>

      <Form.Item {...registerFormRules.password}>
        <Input.Password />
      </Form.Item>

      <Form.Item {...registerFormRules.confirmPassword}>
        <Input.Password />
      </Form.Item>

      <Form.Item {...registerFormRules.agreement} {...tailFormItemLayout}>
        <Checkbox>
          I have read the <a href="">agreement</a>
        </Checkbox>
      </Form.Item>
      <Form.Item {...tailFormItemLayout}>
        <Button type="primary" htmlType="submit" disabled={loading}>
          Register
        </Button>
      </Form.Item>
      <Text type="danger">{error?.message}</Text>
    </Form>
  );
};
