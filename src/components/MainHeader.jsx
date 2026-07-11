import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import HamMenu from './HamMenu';
import { Switch, Button } from 'antd';
import { useTheme } from '../contexts/ThemeContext';


const MainHeader = () => {
    const navigation = useNavigate();
    const [navLinks, setNavLinks] = useState(
        [
            {
                id: 1,
                label: 'Home',
                to: '/'
            },
            {
                id: 2,
                label: 'Markets',
                to: '/'
            },
            {
                id: 3,
                label: 'Contact',
                to: '/contact'
            },
            {
                id: 4,
                label: 'FAQ',
                to: '/faq'
            },
        ]
    )
    const {darkMode, setDarkMode} = useTheme()
    const onChange = checked => {
        setDarkMode(!darkMode);
    };
    return (
        <header className='header sticky'>
            <div className="container mx-auto flex justify-between items-center">
                {/* Logo */}
                <div className='logo'>
                    <img src="../src/assets/images/logo.png" alt="" />
                </div>
                {/* Navigation */}
                <nav className='nav'>
                    <ul className='nav-list lg:flex gap-10 sm:hidden'>
                        {
                            navLinks.map(link => (
                                <li className='nav-item' key={link.id}>
                                    <Link to={link.to} className='nav-link'>{link.label}</Link>
                                </li>
                            ))
                        }
                    </ul>
                </nav>
                {/* Actions */}
                <div className='action-btns'>
                    <div className='container lg:flex gap-5 sm:hidden'>
                        <Button onClick={() => navigation('/login')}>Login</Button>
                        <Button onClick={() => navigation('/register')}>Create an account</Button>
                        <Switch defaultChecked onChange={onChange} />
                    </div>
                </div>
                {/* Hamburger menu */}
                <HamMenu navLinks={navLinks} />


            </div>
        </header>
    );
}

export default MainHeader;




