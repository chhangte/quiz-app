import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="container" style={{maxWidth: '400px', marginTop: '100px', textAlign: 'center'}}>
      <h2 style={{marginBottom: '30px'}}>Login to WebQuiz</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{width: '100%', padding: '15px', marginBottom: '20px', borderRadius: '10px', border: '1px solid #ddd'}}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{width: '100%', padding: '15px', marginBottom: '30px', borderRadius: '10px', border: '1px solid #ddd'}}
        />
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
      <p style={{marginTop: '20px'}}>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default LoginPage;
