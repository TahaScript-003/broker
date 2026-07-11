import React from 'react';
import { Button, Form, Input } from 'antd';
import { httpReq } from '../assets/services/httpReq';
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

const RegisterForm = ({setIsRegistered}) => {
    const onFinish = values => {
        httpReq.post('/users/add',values).then(response => {
            console.log(response);
        })
        setIsRegistered(true)
        console.log(isRegistered);
    }
    return (
        <section className='register-form m-5 py-2'>
            <Form
                {...layout}
                name="nest-messages"
                onFinish={onFinish}
                style={{ maxWidth: 600 }}
                validateMessages={validateMessages}
            >
                {/* Form title */}
                <h2 className='text-center my-5'>Get Started with Us</h2>
                {/*First name Input */}
                <Form.Item name='firstName' label="First Name" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                {/* Last name Input */}
                <Form.Item name='lastName' label="Last Name" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                {/* Email Input */}
                <Form.Item name='email' label="Email" rules={[{ type: 'email' }]}>
                    <Input />
                </Form.Item>
                {/* User Input */}
                <Form.Item name='username' label="Username" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                {/* Password Input */}
                <Form.Item name='password' label="Password" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                {/* Submit button */}
                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Create an account
                    </Button>
                </Form.Item>
            </Form>
        </section>

    )

};
export default RegisterForm;