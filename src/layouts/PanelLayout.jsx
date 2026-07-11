import React, { useContext, useEffect, useState } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, notification, theme } from 'antd';
import { Outlet, useNavigate } from 'react-router-dom';
const { Header, Sider, Content } = Layout;
import { AudioOutlined } from '@ant-design/icons';
import { Input } from 'antd';
import UserBox from '../components/P_UserBox';
const { Search } = Input;
const suffix = (
  <AudioOutlined
    style={{
      fontSize: 16,
      color: '#1677ff',
    }}
  />
);
import { Select } from 'antd';
import PanelBottombar from '../components/P_Bottombar';
import { AuthContext } from '../contexts/AuthContext'


const onSearch = (value, _e, info) => console.log(info === null || info === void 0 ? void 0 : info.source, value);
const handleChange = value => {
  console.log(`selected ${value}`);
};


const PanelLayout = () => {
  const navigation = useNavigate();
  const user = useContext(AuthContext);
  const [collapsed, setCollapsed] = useState(false);

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  // Notification
  const [api, contextHolder] = notification.useNotification();
  useEffect(() => {
    user.fetchUserData();
    api.info({
      message: `Hello ${user.user?.firstName}`,
      description: 'Well come to your user panel',
      showProgress: true,
      pauseOnHover: false,
    });
  }, []);
  return (
    <div className='panel-layout'>
      {contextHolder}
      <Layout className='h-screen'>
        {/* Panel Sider */}
        <Sider trigger={null} collapsible collapsed={collapsed}>
          <div className='logo mx-auto'>
            <img src='../src/assets/images/logo.png' className='scale-80' />
          </div>
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            items={[

              {
                key: 'a',
                icon: <UserOutlined />,
                label: 'Trade',
                onClick: () => navigation('/panel')
              },
              {
                key: 'b',
                icon: <VideoCameraOutlined />,
                label: 'Profile',
                children: [
                  {
                    key: 'b1',
                    label: 'Portfolio',
                    onClick: () => navigation('/panel/portfolio')

                  },
                  {
                    key: 'b2',
                    label: 'Trading History',
                    onClick: () => navigation('/panel/trading-history')
                  },
                  {
                    key: 'b3',
                    label: 'Verification',
                    onClick: () => navigation('/panel/verification')
                  },
                ]
              },
              {
                key: 'c',
                icon: <UploadOutlined />,
                label: 'Finance',
                children: [
                  {
                    key: 'c1',
                    label: 'Deposit'
                  },
                  {
                    key: 'c2',
                    label: 'Withdrawal'
                  },
                  {
                    key: 'c3',
                    label: 'Wallet'
                  },
                ]
              },
            ]}
          />
        </Sider>
        <Layout>
          {/* Panel Header */}
          <Header style={{ padding: 0, background: colorBgContainer}}>
            <div className="container flex items-center gap-10 px-5">
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
              />
              {/* Search box */}
              <Search className='sm:hidden! lg:flex!' placeholder="input search text" onSearch={onSearch} enterButton />
              {/* Language select */}
              <Select
                defaultValue="EN"
                onChange={handleChange}
                options={[
                  { value: 'persian', label: 'FA' },
                  { value: 'english', label: 'EN' },
                ]}
              />
              {/* User box */}
              <UserBox />
            </div>
            {/* Panel Header */}
          </Header>
          {/* Panel Content */}
          <Content >
            <Outlet />
          </Content>
          {/* Panel Bottombar */}
          <PanelBottombar />
        </Layout>
      </Layout>
    </div>
  );
};
export default PanelLayout;


