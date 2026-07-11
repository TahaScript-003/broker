import React, { useContext } from 'react';
import { Dropdown, Space } from 'antd';
import { AuthContext } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const UserBox = () => {
  const user = useContext(AuthContext)
  const items = [
    {
      key: '1',
      label: (
        <a target="_blank" rel="noopener noreferrer" href="https://www.antgroup.com">
          My Profile
        </a>
      ),
    },
    {
      key: '2',
      label: (
        <a target="_blank" rel="noopener noreferrer" href="https://www.aliyun.com">
          Deposit
        </a>
      ),
      // icon: <SmileOutlined />,
    },
    {
      key: '3',
      label: (
        <a target="_blank" rel="noopener noreferrer" href="https://www.luohanacademy.com">
          Withdrawal
        </a>
      ),
    },
    {
      key: '4',
      danger: true,
      label: <Link to='/' onClick={user.logout}>Log Out</Link>,
    },
  ];
  const navigation = useNavigate()
  const userData = useContext(AuthContext)
  return(
    <Dropdown menu={{ items }}>
      <a onClick={e => e.preventDefault()}>
        <Space>
          {userData.user?.email}
        </Space>
      </a>
    </Dropdown>
  )
}
export default UserBox;