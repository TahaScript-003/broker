import React, { useContext } from 'react';
import { Table, Tabs } from 'antd';
import { StocksContext } from '../contexts/StocksContext'
const onChange = key => {
  
};

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Symbol',
    dataIndex: 'symbol',
    key: 'symbol',
  },
  {
    title: 'Change24h',
    dataIndex: 'change24h',
    key: 'change24h',
  },
  {
    title: 'Price',
    dataIndex: 'price',
    key: 'price',
  },
];



const MainStocks = () => {
  const stocks = useContext(StocksContext)
  return (
    <section className='main-stocks relative'>
      <div className="container mx-auto py-10">
        <div className='stocks-content flex justify-between items-center mb-5'>
          <img data-aos="fade-right" className='w-1/2' src="../src/assets/images/monitor.png" alt="" />
          <div data-aos="fade-left" className='stocks-desc'>
            <h2>Unlimited trading experience</h2>
            <p>Access to over a thousand trading symbols</p>
          </div>
        </div>
        <Tabs items={
          stocks.stocksData.map(stock => ({
            key: stock.id,
            label: stock.category,
            children: (
              <Table
                data-aos="flip-right"
                data-aos-duration="1500"
                bordered={false}
                pagination={false}
                rowHoverable={false}
                dataSource={stock.items}
                columns={columns} />
            )
          }))
        } onChange={onChange} />
      </div>
      {/* Coins Image */}
      <img
        className='sm:hidden lg:flex w-80 opacity-15 z-0 rotate-45 absolute top-0 right-20'
        src="../src/assets/images/market (2).png" alt="" />
    </section>
  );
}

export default MainStocks;



