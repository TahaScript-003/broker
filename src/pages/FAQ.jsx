import React, { useEffect, useState } from 'react';
import { Button, Collapse, Tabs, Spin, Alert } from 'antd';
import axios from 'axios';


const FAQ = () => {
  const [faqs, setFaqs] = useState([])
  const [activeCategory, setActiveCategory] = useState(null);


  const fetchFaqs = async () => {
    const response = await axios.get('http://localhost:4000/faqscategories')
    setFaqs(response.data)
    setActiveCategory(response.data[1])
  }
  useEffect(() => {
    fetchFaqs()
  }, []);
  return (
    <div className='faq-page min-h-screen'>
      <div className="container mx-auto">
        <div className='faq-img h-80'>
          {/* <img className='h-100 w-3/4' src="../src/assets/images/faq.png" alt="" /> */}
        </div>
        <div className="category-btns flex gap-5 my-5">
          {faqs.map(category => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category)}
              className='px-10! py-5!'
            >
              {category.name}
            </Button>
          ))}
        </div>
        <Tabs
          items={activeCategory?.tabs.map(tab => ({
            key: tab.id,
            label: tab.title,
            children: (
              <Collapse
                items={tab.faqs.map(faq => ({
                  key: faq.id,
                  label: faq.question,
                  children: <p>{faq.answer}</p>
                }))}
              />
            )
          }))}
        />
      </div>
    </div>
  );
}

export default FAQ;





