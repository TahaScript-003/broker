import React, { useContext, useEffect } from 'react';
import { Divider, Table, Tag } from 'antd';
import { TradeContext } from '../contexts/TradeContext';

const columns = [
  {
    title: 'Date',
    dataIndex: 'date',
    key: 'date',
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'address',
  },
  {
    title: 'Symbol',
    dataIndex: 'symbol',
    key: 'symbol',
  },
  {
    title: 'Type',
    dataIndex: 'type',
    key: 'type',
  },
  {
    title: 'Volume',
    dataIndex: 'volume',
    key: 'volume',
  },
];

const P_TradingHistory = () => {
  const orders = useContext(TradeContext)
  return (
    <div className='trading-history'>
      <div className="container px-10 ">
        {/* Title */}
        <Divider orientation="center">Trading History</Divider>
        {/* Orders Table */}
        <Table columns={columns} dataSource={orders.orders} pagination={true} size='small' />
      </div>
    </div>
  );
}

export default P_TradingHistory;

