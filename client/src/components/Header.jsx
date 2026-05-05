import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header>
      <div className="container" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Link to="/" style={{color: '#fff', textDecoration: 'none'}}>
          <h1>WebQuiz</h1>
        </Link>
        <div style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
          {user ? (
            <>
              <Link to="/history" style={{color: '#fff', textDecoration: 'none', fontWeight: '500'}}>History</Link>
              <span style={{fontWeight: '600'}}>Hi, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-outline" style={{color: '#fff', borderColor: '#fff', padding: '5px 15px', fontSize: '0.9rem'}}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{color: '#fff', textDecoration: 'none', fontWeight: '500'}}>Login</Link>
              <Link to="/register" className="btn btn-outline" style={{color: '#fff', borderColor: '#fff', padding: '5px 15px', fontSize: '0.9rem', textDecoration: 'none'}}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
