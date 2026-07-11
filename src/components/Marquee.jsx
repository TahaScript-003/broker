import React from 'react';
import { Card, Space, Statistic } from 'antd';

const stocks = {
  categories: [
      {
          id: 1,
          name: 'crypto',
          items: [
              {
                  id:100,
                  symbol: 'BTC/USDT',
                  price: '60500.50',
                  change24h: 2.3,
              },
              {
                  id:101,
                  symbol: 'ETH/USDT',
                  price: '3000.50',
                  change24h: 1.8,
              },
              {
                  id:102,
                  symbol: 'SOL/USDT',
                  price: '150.20',
                  change24h: 5.3,
              },
              {
                id:103,
                symbol: 'BTC/USDT',
                price: '60500.50',
                change24h: 2.3,
            },
            {
                id:104,
                symbol: 'ETH/USDT',
                price: '3000.50',
                change24h: 1.8,
            },
            {
                id:105,
                symbol: 'SOL/USDT',
                price: '150.20',
                change24h: 5.3,
            },
          ]
      },
      {
          id: 2,
          name: 'forex',
          items: [
              {
                  id:200,
                  symbol: 'EUR/USD',
                  price: '1.0850',
                  change24h: 5.2,
              },
              {
                  id:201,
                  symbol: 'GBP/USD',
                  price: '1.2650',
                  change24h: -0.5,
              },
              {
                  id:202,
                  symbol: 'USD/JPY',
                  price: '135.20',
                  change24h: 0.8,
              },
          ]
      },
  ]
}

const Marquee = () => (
  <section className='marquee my-20'>
    <div className="container flex">
      {
        stocks.categories[0].items.map(item=> (
          <Card key={item.id}>
              <div className='card-top flex items-center gap-5'>
                <h2>{item.symbol}</h2>
                <p>{item.price}</p>
              </div>
              <div className='card-bottom flex justify-around w-1/1 mt-1'>
              <Statistic title='Change24h' value={item.change24h} />
              </div> 
          </Card>
        ))
      }
    </div>
  </section>
);
export default Marquee;