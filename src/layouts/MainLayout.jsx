import React from 'react';
import { Outlet } from 'react-router-dom';
import MainHeader from '../components/MainHeader';
import MainFooter from '../components/MainFooter';
import { useTheme } from '../contexts/ThemeContext';

const MainLayout = () => {
    const {darkMode} = useTheme();
    return (
        <div className='main-layout' data-theme={darkMode === true && 'dark'}>
            {/* Header */}
            <MainHeader/>
            {/* Content */}
            <Outlet/>
            {/* Footer */}
            <MainFooter/>
        </div>
    );
}

export default MainLayout;
