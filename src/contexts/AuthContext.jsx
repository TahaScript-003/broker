import React, { useEffect } from 'react';
import { createContext, useState } from 'react';
import { httpReq } from '../assets/services/httpReq';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  async function fetchUserData() {
    const token = localStorage.getItem('token');
    if (token) {
      const response = await httpReq('/auth/me', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setUser(response.data)

    } else {
      window.location.href = '/login';
    }

  }


  const logout = () => {
    setUser(null);
    localStorage.removeItem('token')
  };

  const updatUserEmail = async (email) => {
    const response = await httpReq(`/users/${user.id}`, {
      method: 'PUT',
      data: {
        email: email
      }
    })
    console.log(response);
  }

  return (
    <AuthContext.Provider value={{ user, logout, updatUserEmail, fetchUserData }}>
      {children}
    </AuthContext.Provider>
  );
};
