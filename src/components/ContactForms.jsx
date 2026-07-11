import React from 'react';
import { Button, Form, Input } from 'antd';
const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};

const validateMessages = {
  required: '${label} is required!',
  types: {
    email: '${label} is not a valid email!',
    number: '${label} is not a valid number!',
  },
  number: {
    range: '${label} must be between ${min} and ${max}',
  },
};
const onFinish = values => {
  console.log(values);
};
const ContactForm = () => (
  <div className='contact-form sm:w-1/1 md:w-2/3 flex justify-center items-center'>
    <Form
      className='w-full'
      {...layout}
      name="nest-messages"
      onFinish={onFinish}
      validateMessages={validateMessages}
    >
      {/* Name Input */}
      <Form.Item name={['user', 'name']} label="Name" >
        <Input />
      </Form.Item>
      {/* Email Input */}
      <Form.Item name={['user', 'email']} label="Email" rules={[{ type: 'email' }]}>
        <Input />
      </Form.Item>
      {/* Number Input  */}
      <Form.Item name={['user', 'number']} label="Number" >
        <Input />
      </Form.Item>
      {/* Comment text area */}
      <Form.Item name={['user', 'comment']} label="Comment">
        <Input.TextArea />
      </Form.Item>
      {/* Submit button */}
      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
  </div>
);
export default ContactForm;