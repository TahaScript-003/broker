import React, { useState } from 'react';
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';
import { Avatar, Card } from 'antd';
import axios from 'axios';
import { useEffect } from 'react';
const { Meta } = Card;

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


// import required modules
import { Pagination, Autoplay, Navigation } from 'swiper/modules';



const Articles = () => {
    const [articles, setArticles] = useState([])
    const fetchAtricles = async () => {
        await axios.get('https://newsapi.org/v2/everything?q=stock+market&apiKey=170cf0bb5a814f29a40239e9149f8090')
            .then(response => {
                setArticles(response.data.articles)
            })
    }
    useEffect(() => {
        fetchAtricles()
    }, []);
    return (
        <section className='articles-section my-10'>
            <div className="container mx-auto py-15">
                <h2 className='text-center mb-10'>Articles</h2>
                <article className='flex justify-between'>
                    <Swiper

                        slidesPerView={1}
                        spaceBetween={10}
                        pagination={{
                            clickable: true,
                        }}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                          }}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            768: {
                                slidesPerView: 3,
                                spaceBetween: 40,
                            },
                            1024: {
                                slidesPerView: 4,
                                spaceBetween: 50,
                            },
                        }}
                        navigation={true}
                        modules={[Autoplay, Pagination, Navigation]}
                        className="mySwiper"
                    >
                        {
                        articles.slice(4,12).map(article => (
                            <SwiperSlide >
                                <Card className='w-75'
                                    cover={
                                        <img
                                            className='h-1/1'
                                            alt="example"
                                            src={article.urlToImage}
                                        />
                                    }
                                    actions={[
                                        <p>{article.publishedAt}</p>,
                                        <p>{article.author}</p>
                                    ]}
                                >
                                    <Meta
                                        title={article.title}
                                        description={article.description}
                                    />
                                </Card>
                            </SwiperSlide>

                        ))
                    }
                    </Swiper>
                </article>
            </div>
        </section>
    );
}

export default Articles;












