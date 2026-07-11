import React, { useContext, useState } from 'react';
import { Button, Modal } from 'antd';
import { Form, Input } from 'antd';


const VerifyForm = ({user}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const onFinish = values => {
    console.log('Success:', values);
    console.log(values.newEmail);
    user.updatUserEmail(values.newEmail)
  };
  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  console.log(user);
  return (
    <>
      <Button type="primary" onClick={showModal}>
        Edit
      </Button>
      <Modal
        title="Basic Modal"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form
          name="basic"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="Current Email"
            name="current-email"
          >
            <label htmlFor="">{user.user?.email}</label>
          </Form.Item>

          <Form.Item
            label="New Email"
            name="newEmail"
            rules={[{  message: 'Please input your password!' }]}
          >
            <Input/>
          </Form.Item>

          <Form.Item label={null}>
            <Button type="primary" htmlType="submit" onClick={handleOk}>
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};
export default VerifyForm;




