import axios from 'axios';
import { createContext, useContext, useState, useEffect } from 'react';

export const StocksContext = createContext();

export const StocksProvider = ({ children }) => {
  const [stocksData, setStocksData] = useState([]);
   
  const fetchStocksData = async () => {
    const respons = await axios.get('http://localhost:3000/stocks')
    setStocksData(respons.data)
  }
  useEffect(() => {
    fetchStocksData();
  }, []);

  return (
    <StocksContext.Provider value={{ stocksData }}>
      {children}
    </StocksContext.Provider>
  );
};
