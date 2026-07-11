import React from 'react';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { animate, stagger } from "motion"
import { splitText } from "motion-plus"
import { useEffect, useRef } from "react"

const heroData = {
    title: 'From Beginner to Pro – We’ve Got You Covered',
    description: 'Free trading signals, educational resources, and a platform built for all experience levels',
    coinPath: 'https://demo.onlinebashim.com/bitraderdark/wp-content/uploads/sites/3/2023/10/banner_coin.png'
}

const Hero = () => {
    const navigation = useNavigate()
       const containerRef = useRef(null)

    useEffect(() => {
        document.fonts.ready.then(() => {
            if (!containerRef.current) return

            containerRef.current.style.visibility = "visible"

            const { words} = splitText(containerRef.current.querySelector('h3'))

            animate(
                words,
                { opacity: [0, 1], y: [10, 0] },
                {
                    type: "spring",
                    duration: 2,
                    bounce: 0,
                    delay: stagger(0.05),
                }
            )
        })
    }, [])
    return (
        <section className='hero pt-5'>
            <div className="container mx-auto flex justify-between">
                {/* Hero content */}
                <div className='hero-content sm:w-1/1 md:w-1/2' ref={containerRef}>
                    {/* Hero heading */}
                    <h1 data-aos="fade">{heroData.title}</h1>
                    <h3>{heroData.description}</h3>
                    {/* Hero buttons */}
                    <div className="hero-btns flex gap-5 mt-5">
                        <Button onClick={()=>navigation('/register')}>Start Trading</Button>
                        <Button>Markets</Button>
                    </div>
                </div>
                {/* Hero image */}
                <div className='hero-img sm:hidden md:flex' data-aos="zoom-in">
                    {/* <Chart/> */}
                    <img className='w-100 h-100 transform -scale-x-100' src="../src/assets/images/character.png" alt="" />
                </div>
                {/* Coin */}
                <div className='coin'>
                    <img src={heroData.coinPath} alt="" />
                </div>

            </div>
        </section>
    );
}

export default Hero;
