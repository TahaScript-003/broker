import { AppleOutlined, InstagramOutlined, WhatsAppOutlined, XOutlined, YoutubeOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import React from 'react';
import { Link } from 'react-router-dom';

const lists = [
    {
        id: 1,
        title: 'Resources',
        navLinks: [
            {
                id: 10,
                label: 'Home',
                to: '/'
            },
            {
                id: 11,
                label: 'Markets',
                to: '/'
            },
            {
                id: 12,
                label: 'API Documentation',
                to: '/'
            },
            {
                id: 13,
                label: 'Press & Media',
                to: '/'
            },
        ]
    },
    {
        id: 2,
        title: 'Support',
        navLinks: [
            {
                id: 20,
                label: 'Home',
                to: '/'
            },
            {
                id: 21,
                label: 'FAQ',
                to: '/'
            },
            {
                id: 22,
                label: 'Customer Support',
                to: '/'
            },
            {
                id: 23,
                label: 'Live chat',
                to: '/'
            },

        ]
    },
    {
        id: 3,
        title: 'Company',
        navLinks: [
            {
                id: 30,
                label: 'Careers',
                to: '/'
            },
            {
                id: 31,
                label: 'Press Releases',
                to: '/'
            },
            {
                id: 32,
                label: 'Partnerships',
                to: '/'
            },

        ]
    },
    {
        id: 4,
        title: 'Legal',
        navLinks: [
            {
                id: 40,
                label: 'Terms of Services',
                to: '/'
            },
            {
                id: 41,
                label: 'Privacy',
                to: '/'
            },
            {
                id: 42,
                label: 'AML/KYC',
                to: '/'
            },
        ]
    },
]
const MainFooter = () => {
    return (
        <footer className='footer'>
            <div className="container mx-auto">
                {/* Footer Top */}
                <div className='footer-top flex sm:flex-col md:flex-row justify-between gap-5'>
                    {/* Description */}
                    <div className='description flex flex-col gap-3'>
                        <div className="logo">
                           <img src="../src/assets/images/logo.png" alt="" />
                        </div>
                        <p className='text'>Send and receive digital payments through broker licensed and secure online platform from anywhere.</p>
                        <div className="download-btns flex gap-2">
                            {/* Google play */}
                            <Button className='py-4!'>Google Play
                                <img src="../src/assets/images/google-play.png" alt="" />
                            </Button>
                            {/* App Store */}
                            <Button className='py-4!'>App Store
                                <AppleOutlined />
                            </Button>
                        </div>
                    </div>
                    {/* Navigation */}
                    <nav className='nav flex gap-10 pt-5'>
                        {
                            lists.map(list => (
                                <ul key={list.id} className='nav-list flex flex-col gap-1'>
                                    <h2>{list.title}</h2>
                                    {
                                        list.navLinks.map(link => (
                                            <li key={link.id} className='nav-item'>
                                                <Link to={link.to}>{link.label}</Link>
                                            </li>
                                        ))
                                    }
                                </ul>
                            ))
                        }
                    </nav>
                </div>
                {/* Footer Bottom */}
                <div className='footer-bottom flex justify-between items-center py-5 mt-10'>
                    {/* Copy Right */}
                    <div className="copy-right">© 2024-2025 aISatoshi. All rights reserved.</div>
                    {/* Social Media Icons */}
                    <div className="social-media flex gap-5">
                        <InstagramOutlined />
                        <XOutlined />
                        <WhatsAppOutlined />
                        <YoutubeOutlined />
                    </div>
                </div>

            </div>

        </footer>
    );
}

export default MainFooter;
