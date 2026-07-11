import React, { useState } from 'react';
import { Button, Drawer, Space } from 'antd';
import { Link } from 'react-router-dom';
import { MenuOutlined } from '@ant-design/icons';



const HamMenu = ({ navLinks }) => {
    const [open, setOpen] = useState(false);
    // Drawer comes from the top of the page 
    const [placement, setPlacement] = useState('top');
    const showDrawer = () => {
        setOpen(true);
    };
    const onClose = () => {
        setOpen(false);
    };
    return (
        <div className='ham-menu sm:flex lg:hidden'>
            <Space>
                <Button type="primary" onClick={showDrawer}>
                <MenuOutlined/>
                </Button>
            </Space>
            <Drawer
                placement={placement}
                closable={false}
                onClose={onClose}
                open={open}
                key={placement}
            >
                {/* Hamburger menu navigation */}
                <nav className='ham-nav'>
                    <ul className='ham-nav-list'>
                        {
                            navLinks.map(link => (
                                <>
                                <li className='ham-nav-item'>
                                    <Link to={link.to}>{link.label}</Link>
                                </li>
                                <hr />
                                </>
                                
                            ))
                        }
                    </ul>
                </nav>
            </Drawer>
            
        </div>
    );
};
export default HamMenu;