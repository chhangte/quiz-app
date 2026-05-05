import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('quizUser');
    const token = localStorage.getItem('quizToken');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
      axios.defaults.headers.common['x-auth-token'] = token;
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
    setUser(res.data.user);
    localStorage.setItem('quizUser', JSON.stringify(res.data.user));
    localStorage.setItem('quizToken', res.data.token);
    axios.defaults.headers.common['x-auth-token'] = res.data.token;
  };

  const register = async (name, email, password) => {
    const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
    setUser(res.data.user);
    localStorage.setItem('quizUser', JSON.stringify(res.data.user));
    localStorage.setItem('quizToken', res.data.token);
    axios.defaults.headers.common['x-auth-token'] = res.data.token;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('quizUser');
    localStorage.removeItem('quizToken');
    delete axios.defaults.headers.common['x-auth-token'];
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
