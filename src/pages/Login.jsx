import React from 'react';
import LoginForm from '../components/LoginForm';

const Login = () => {
    return (
        <div className='login-page flex items-center justify-center w-full h-screen'>
            <div className="container flex justify-center">
                <LoginForm/>
            </div>
        </div>
    );
}

export default Login;
