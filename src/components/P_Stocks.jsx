import React, { useState } from 'react';
import { Card, Input, Tabs } from 'antd';
import { useNavigate } from 'react-router-dom';



const Stocks = ({stocks}) => {
    const navigation = useNavigate()
    const stockCardHandler = (item) => {
        navigation(`/panel/${item.id}`)
    }
    return (
        <div className='product-cards'>
            <div className="container mx-auto p-5">
                <Tabs 
                    defaultActiveKey="1" 
                    items={
                        stocks.map(stock => ({
                            key: stock.id.toString(),
                            label: stock.category,
                            children: (
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2">
                                    {stock.items.map(item => (
                                        <div className="col" key={item.id}>
                                            <Card title={item.symbol} variant="borderless" onClick={()=>stockCardHandler(item)}>
                                                <p>Price: {item.price}</p>
                                                <p>24h Change: {item.change24h}%</p>
                                            </Card>
                                        </div>
                                    ))}
                                </div>
                            )
                        }))
                    } 
                />
            </div>
        </div>
    );
}

export default Stocks;