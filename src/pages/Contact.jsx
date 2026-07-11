import React from 'react';
import { Avatar, List } from 'antd';
import ContactForm from '../components/ContactForms';
import { EnvironmentOutlined, InstagramOutlined, LinkedinOutlined, MailOutlined, PhoneOutlined, WhatsAppOutlined, YoutubeOutlined } from '@ant-design/icons';

const info = [
    {
        id: 1,
        title: 'Phone',
        description: '0917749254',
        icon: <PhoneOutlined /> ,
    },
    {
        id: 2,
        title: 'Email',
        description: 'onlinebashim.com@gmail.com',
        icon:<MailOutlined/> ,
    },
    {
        id: 3,
        title: 'Address',
        description: 'Iran,Tehran,Jordan',
        icon:<EnvironmentOutlined/> ,
    },

];
const socialMedia = [
    {
        title: 'YouTube',
        icon: <YoutubeOutlined />
    },
    {
        title: 'Instagram',
        icon: <InstagramOutlined />
    },
    {
        title: 'Linkedin',
        icon: <LinkedinOutlined />
    },
    {

        title: 'WhatsApp',
        icon: <WhatsAppOutlined />
    },
]
const Contact = () => {
    return (
        <div className='contact-page'>
            <div className="container mx-auto flex items-center sm:flex-col sm:gap-5 md:flex-row">
                {/* Contact information */}
                <div className="contact-info sm:1/1 md:w-1/3">
                    {/* Title & Text */}
                    <h2>Contact us</h2>
                    <p>We're here to offer expert guidance, support, and answers to your questions.
                        Fill out the contact form, and our skilled representatives will be in touch soon.</p>
                    {/* Socila Media */}
                    <div className='social-media flex gap-5 mt-5 mb-20'>
                        {
                            socialMedia.map((media,index) => (
                                <span key={index} className='text-3xl'>{media.icon}</span>
                            ))
                        }
                    </div>
                    {/* Info List */}
                    <List
                        itemLayout="horizontal"
                        dataSource={info}
                        renderItem={item => (
                            <List.Item>
                                <List.Item.Meta
                                    avatar={<Avatar src={item.icon} />}
                                    title={<a href="https://ant.design">{item.title}</a>}
                                    description={item.description}
                                />
                            </List.Item>
                        )}
                    />
                </div>
                {/* Contact form */}
                <ContactForm />
            </div>
        </div>
    );
}

export default Contact;


