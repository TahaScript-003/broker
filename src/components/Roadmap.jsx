import React from 'react';
import { Timeline } from 'antd';

const roadmapData = [
    {
        id: 1,
        title: 'REGISTER',
        description: 'Open a live account and start trading in just minutes.'
    },
    {
        id: 2,
        title: 'FUND',
        description: 'Fund your account using a wide range of funding methods'
    },
    {
        id: 3,
        title: 'TRADE',
        description: 'Access 1000+ instruments across all asset classes'
    }
]
const Roadmap = () => {
    return (
        <section className='roadmap py-20'>
            <div className="container mx-auto">
                <h2 className='text-center mb-10'>Start Trading in 4 Simple Steps</h2>
                {/* Roadmap content */}
                <Timeline
                    mode="alternate"
                    children
                    items={
                        roadmapData.map((step, index) => (
                            {
                                dot: index + 1,
                                children: (
                                    <div data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
                                        data-aos-duration="1500"
                                    >
                                        <h3>{step.title}</h3>
                                        <p>{step.description}</p>
                                    </div>
                                )

                            }
                        ))
                    }
                />
            </div>
        </section>
    );
}


export default Roadmap;


