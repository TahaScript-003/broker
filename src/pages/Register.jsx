import React, { useState } from 'react';
import RegisterForm from '../components/RegisterForm';
import { Result, Button } from 'antd';
import { SmileOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const navigation = useNavigate()
    const [isRegistered, setIsRegistered] = useState(false)
    return (
        <div className='register-page flex items-center justify-center w-full h-screen'>
            <div className="container w-1/2">
                {
                    isRegistered === false ? (<RegisterForm setIsRegistered={setIsRegistered} />)
                        : (<Result
                            icon={<SmileOutlined/>}
                            title="Great, You have just registered!"
                            extra={<Button type="primary" onClick={()=>navigation('/login')}>Next</Button>}
                        />
                        )

                }

            </div>
        </div>
    );
}

export default Register;
