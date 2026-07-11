import React, { useContext, useState } from 'react';
import { Button, Statistic, Modal, Input } from 'antd';
import CountUp from 'react-countup';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { TradeContext } from '../contexts/TradeContext';
const formatter = value => <CountUp end={value} separator="," />;

const P_Bottombar = () => {
    const trade = useContext(TradeContext)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [counter, setCounter] = useState(100);

    const showModal = () => {
        setIsModalOpen(true);
    };
    const handleOk = () => {
        setIsModalOpen(false);
        trade.balance ? trade.setBalance(parseInt(trade.balance) + counter) : trade.setBalance(counter)
    };
    const handleCancel = () => {
        setIsModalOpen(false);
    };
    // Counter Functions 
    const plusHandler = () => {
        counter < 1000 && setCounter(counter + 100)
    };
    const minusHandler = () => {
        counter > 100 && setCounter(counter - 100)
    };


    return (
        <div className='panel-bottombar'>
            <div className="container flex justify-between items-center px-5 py-2">
                <div className="assets flex gap-10">
                    <Statistic title="Assets/Total" value={trade.balance} formatter={formatter} />
                    <Statistic title="Available For Operation" value={trade.balance} formatter={formatter} />
                </div>
                <div className="trade-btns flex gap-5">
                    <Button className='py-5!' onClick={showModal}>Deposit</Button>
                    <Button className='py-5!'>Withdrawal</Button>
                    <Modal
                        title="Deposit"
                        closable={{ 'aria-label': 'Custom Close Button' }}
                        open={isModalOpen}
                        onOk={handleOk}
                        onCancel={handleCancel}
                    >
                        <div className="counter flex gap-5 my-5">
                            {/* Plus Btn */}
                            <Button onClick={plusHandler}>
                                <PlusOutlined />
                            </Button>
                            {/* Input */}
                            <Input disabled value={counter} />
                            {/* Minus Btn */}
                            <Button onClick={minusHandler}>
                                <MinusOutlined />
                            </Button>
                        </div>
                    </Modal>
                </div>
            </div>
        </div>
    );
}

export default P_Bottombar;



