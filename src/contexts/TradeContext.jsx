import { useEffect } from 'react';
import { createContext, useState } from 'react';

export const TradeContext = createContext();

export const TradeProvider = ({ children }) => {
  // Balance Amount 
  const [balance, setBalance] = useState(parseInt(localStorage.getItem('balance')));

  // Total Deposit Amount
  const [totalDeposit, setTotalDeposit] = useState(balance);

  // Portfolio 
  const [portfolio, setPortfolio] = useState(JSON.parse(localStorage.getItem('portfolio')));
  const placePortfolio = (symbol, type, volume, price) => {
    const newItem = {
      symbol,
      type,
      volume,
      price,
      date: new Date().toISOString()
    }
    portfolio ? setPortfolio([...portfolio, newItem]) : setPortfolio([newItem]); 
  }

  // Orders
  const [orders, setOrders] = useState(JSON.parse(localStorage.getItem('orders')));
  const placeOrder = (symbol, type, volume, price) => {
    const newOrder = {
      id: Date.now(),
      symbol,
      type,
      volume,
      price,
      status: 'filled',
      date: new Date().toISOString()
    };

    orders ? setOrders([...orders, newOrder]) : setOrders([newOrder])

    return newOrder;
  };

  // Set Values In Local Storage 
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('balance', JSON.stringify(balance));
    localStorage.setItem('portfolio', JSON.stringify(portfolio));
  }, [orders, balance, placePortfolio]);

  return (
    <TradeContext.Provider value={{
      orders,
      placeOrder,
      balance,
      setBalance,
      totalDeposit,
      setTotalDeposit,
      portfolio,
      setPortfolio,
      placePortfolio
    }}>
      {children}
    </TradeContext.Provider>
  );
};
