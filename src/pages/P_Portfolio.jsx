import React, { useContext, useEffect } from 'react';
import { Divider, Table, Tag } from 'antd';
import { useState } from 'react';
import { TradeContext } from '../contexts/TradeContext';

const columns = [
  {
    title: 'Date',
    dataIndex: 'date',
    key: 'date',
  },
  {
    title: 'Symbol',
    dataIndex: 'symbol',
    key: 'symbol',
  },
  {
    title: 'Price',
    dataIndex: 'price',
    key: 'price',
  },
  {
    title: 'Volume',
    dataIndex: 'volume',
    key: 'volume',
  }
];

const P_Portfolio = () => {
  const trade = useContext(TradeContext)
  return (
    <div className='trading-history'>
      <div className="container px-10">
        {/* Title */}
        <Divider orientation="center">Trading History</Divider>
        {/* Orders Table */}
        <Table columns={columns} dataSource={trade.portfolio} pagination={true} size='small'/>
      </div>
    </div>
  );
}

export default P_Portfolio;

