import React, { useContext } from 'react';
import Roadmap from '../components/Roadmap';
import Marquee from '../components/Marquee';
import MainStocks from '../components/MainStocks';
import { TradeContext } from '../contexts/TradeContext';
import Articles from '../components/Articles';
import Hero from '../components/Hero';
import Features from '../components/FeaturesSection';
import { motion, useScroll } from "motion/react"


const Home = () => {
    const trade = useContext(TradeContext)
    const { scrollYProgress } = useScroll()
    return (
        <div className='home-page'>
            <motion.div
                id="scroll-indicator"
                style={{
                    scaleX: scrollYProgress,
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 10,
                    originX: 0,
                    backgroundColor: "#ff0088",
                }}
            />
            {/* Hero Section */}
            <Hero/>
            {/* Marquee */}
            <Marquee/>
            {/* Features Section */}
            <Features/>
            {/* Stocks Table */}
            <MainStocks/>
            {/* Roadmap */}
            <Roadmap/>
            {/* Articles */}
            <Articles/>
        </div>
    );
}

export default Home;



