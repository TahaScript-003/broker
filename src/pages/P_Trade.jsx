import React, { useContext } from 'react';
import Stocks from '../components/P_Stocks';
import { StocksContext } from '../contexts/StocksContext';
import { useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';


const P_Trade = () => {
    const stocks = useContext(StocksContext)
    return (
        <div className='trade-page'>
            <Stocks stocks={stocks.stocksData} />
        </div>
    )
};
export default P_Trade;



