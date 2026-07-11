import React from 'react';
import axios from 'axios';

const baseURL = 'https://dummyjson.com'

export const httpReq = axios.create({
    baseURL: baseURL,
})


httpReq.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
  
  
  httpReq.interceptors.response.use(
    (response) => {
      
      return response;
    },
    (error) => {
      if (error.response) {
        switch (error.response.status) {
          case 401:
            localStorage.removeItem('token');
            window.location.href = '/login';
            break;
  
          case 403:
            alert('You are not permitted!');
            break;
  
          case 404:
            console.error('Error 404!');
            break;
  
          case 500:
            alert('There is something wrong with server!');
            break;
  
          default:
            console.error('Unknown:', error);
        }
      } else if (error.code === 'ERR_NETWORK') {
        alert('Please check your internet connection!');
      }
  
      return Promise.reject(error);
    }
  );