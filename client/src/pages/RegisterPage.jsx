import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="container" style={{maxWidth: '400px', marginTop: '100px', textAlign: 'center'}}>
      <h2 style={{marginBottom: '30px'}}>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Full Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          required
          style={{width: '100%', padding: '15px', marginBottom: '20px', borderRadius: '10px', border: '1px solid #ddd'}}
        />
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
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
      <p style={{marginTop: '20px'}}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
