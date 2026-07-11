import React, { useContext } from 'react';
import { Divider, List, Tag, Typography } from 'antd';
import VerifyForm from '../components/P_VerifyForm';
import { AuthContext } from '../contexts/AuthContext';
const data = [
  {
    id: 1,
    title: 'Email'
  },
  {
    id: 2,
    title: 'Phone'
  },
  {
    id: 3,
    title: 'Language'
  },

];
const P_Verfication = () => {
  const user = useContext(AuthContext);
  return (
    <div className='mx-10 px-10'>
      <Divider orientation="center">Verification</Divider>
      <List
        bordered
        dataSource={data}
        renderItem={item => (
          <List.Item className='flex!'>
            {/* Text */}
            <Typography.Text>
              <div>{item.title}</div>
              <Tag color="green">Verified</Tag>
            </Typography.Text>
            {/* Modal button (verify) */}
            <VerifyForm user={user}/>
          </List.Item>
        )}
      />
    </div>
  )
};
export default P_Verfication;



