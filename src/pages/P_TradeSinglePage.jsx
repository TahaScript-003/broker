import React, { useContext, useEffect, useState } from "react";
import {
    Button,
    Card,
    notification,
    Segmented,
} from "antd";
import { useParams } from "react-router-dom";
import { CandleChart } from "../components/CandleChart";
import { StocksContext } from "../contexts/StocksContext";
import { TradeContext } from "../contexts/TradeContext";

const P_TradeSinglePage = () => {
    const { stockName } = useParams();
    // Contexts
    const stocks = useContext(StocksContext);
    const trade = useContext(TradeContext);

    // States
    const [currentStock, setCurrentStock] = useState(null);
    const [tradeType, setTradeType] = useState("Buy");
    const [tradeVolume, setTradeVolume] = useState(0.1);

    // Finding the stock
    useEffect(() => {
        const allItems = stocks.stocksData.flatMap((category) => category.items);
        setCurrentStock(allItems.find((item) => item.id.toString() === stockName));
    }, [stockName, stocks.stocksData]);

    // Trade Type
    const handleTradeType = (value) => {
        setTradeType(value);
    };

    // Notification
    const [api, contextHolder] = notification.useNotification();
    const openNotification = (placement, type) => {
        if (type === "success") {
            api.success({
                message: "The trade has been successfully opened",
                placement,
            });
        } else {
            api.warning({
                message: "Your assets are not enough!",
                placement,
            });
        }
    };

    // Trade Handlers (Function)
    const handleBuy = () => {
        if (trade.balance >= (currentStock.price * tradeVolume)) {
            trade.setBalance(trade.balance - (currentStock.price * tradeVolume));
            trade.placeOrder(
                currentStock.symbol,
                tradeType,
                tradeVolume,
                currentStock.price
            );
            const item = trade.portfolio?.find(item => item.symbol.toString() === currentStock.symbol.toString());
            if (item) {
                item.volume += tradeVolume;
            } else {
                trade.placePortfolio(
                    currentStock.symbol,
                    tradeType,
                    tradeVolume,
                    currentStock.price
                );
            }
            openNotification("top", "success");
        } else {
            openNotification("top", "warning");
        }
    };
    const handleSell = () => {
        const item = trade.portfolio?.find(item => item.symbol.toString() === currentStock.symbol.toString());
        if (item?.volume >= tradeVolume) {
            trade.setBalance(trade.balance + (currentStock.price * tradeVolume));
            trade.placeOrder(
                currentStock.symbol,
                tradeType,
                tradeVolume,
                currentStock.price
            );
            if (item) {
                item.volume -= tradeVolume;
            } else {
                trade.placePortfolio(
                    currentStock.symbol,
                    tradeType,
                    tradeVolume,
                    currentStock.price
                );
            }
            openNotification("top", "success");
        } else {
            openNotification("top", "warning");
        }
    };

    return (
        <div className="trade-single-page">
            <div className="container flex sm:flex-col lg:flex-row gap-5 p-5 border">
                {contextHolder}
                {/* Chart */}
                <div className="chart sm:w-1/1 lg:w-2/3">
                    <div className="title mb-4">
                        <h2>{currentStock?.name}</h2>
                        <small>{currentStock?.symbol}</small>
                    </div>
                    <CandleChart />
                </div>
                {/* Trade Card */}
                <Card
                    className="lg:w-80"
                    size="large"
                    title="Opening of a trade"
                >
                    <div className="trade-type flex justify-center gap-5">
                        <Segmented
                            size="large"
                            options={["Buy", "Sell"]}
                            onChange={handleTradeType}
                        />
                    </div>
                    <div className="price text-center my-5">
                        Price : {currentStock?.price}
                    </div>
                    <div className="trade-volume my-5">
                        <input
                            type="number"
                            className="w-1/1!"
                            onChange={(e) => setTradeVolume(parseInt(e.target.value))}
                            size="large"
                            min={0.1}
                            max={5.0}
                            step={0.1}
                        />
                    </div>
                    {/* Trade Button */}
                    <Button
                        className={
                            tradeType === "Buy" ? "bg-green-500! w-1/1" : "bg-red-500! w-1/1"
                        }
                        onClick={tradeType === "Buy" ? handleBuy : handleSell}
                    >
                        {tradeType}
                    </Button>
                </Card>
            </div>
        </div>
    );
};

export default P_TradeSinglePage;
