import React from 'react';
import { Statistic } from 'antd';
import CountUp from 'react-countup';

const Features = () => {
    const formatter = value => <CountUp end={value} separator="," />;
    return (
        <section className='features my-20'>
            <div className="container mx-auto" data-aos="fade-up">
                {/* Features heading */}
                <h2 className='text-center'>Why Traders Choose Us</h2>
                <h3 className='text-center my-5'>Enjoy industry-low commissions with no hidden charges – keep more of your profits.</h3>
                {/* Features content */}
                <div className='features-content mt-10'>
                    {/* Grid */}
                    <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 md:gap-10 sm:gap-10">
                        <div className="col flex justify-center">
                            <Statistic title="Active Users" value={200} formatter={formatter} />
                        </div>
                        <div className="col flex justify-center">
                            <Statistic title="Client Support" value={24} formatter={formatter} />
                        </div>
                        <div className="col flex justify-center">
                            <Statistic title="Trading Platforms" value={4} formatter={formatter} />
                        </div>
                        <div className="col flex justify-center">
                            <Statistic title="Forex Awards" value={10} formatter={formatter} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Features;



