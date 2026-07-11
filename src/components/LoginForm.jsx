import React, { useContext } from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input} from 'antd';
import { httpReq } from '../assets/services/httpReq';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
    // Navigate
    const navigate = useNavigate()
    const onFinish = values => {
        httpReq.post('/auth/login',values).then(response => {
            if(response.data.accessToken){
                // Saving access token in local storage
                console.log(response.data);
                localStorage.setItem('token',response.data.accessToken)
                navigate('/panel')
            }
        })
    
    };
    return (
        <div className='login-form p-10'>
            <Form
                className='w-250'
                name="login"
                style={{ maxWidth: 360 }}
                onFinish={onFinish}
            >
                {/* Form title */}
                <h2 className='text-center mb-5'>Client Portal Login</h2>
                <Form.Item
                    name="username"
                    rules={[{ required: true, message: 'Please input your Username!' }]}
                >
                    <Input prefix={<UserOutlined />} placeholder="Username" />
                </Form.Item>
                <Form.Item
                    name="password"
                    rules={[{ required: true, message: 'Please input your Password!' }]}
                >
                    <Input prefix={<LockOutlined />} type="password" placeholder="Password" />
                </Form.Item>
                {/* <Form.Item>
                    <Flex justify="space-between" align="center">
                        <Form.Item name="remember" valuePropName="checked" >
                            <Checkbox>Remember me</Checkbox>
                        </Form.Item>
                        <a href="">Forgot password</a>
                    </Flex>
                </Form.Item> */}

                <Form.Item>
                    <Button block type="primary" htmlType="submit">
                        Log in
                    </Button>
                    or <a href="">Register now!</a>
                </Form.Item>
            </Form>
        </div>

    );
};
export default LoginForm;