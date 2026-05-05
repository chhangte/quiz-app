import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchHistory = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/results/history');
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [user, navigate]);

  if (loading) return <div className="container">Loading history...</div>;

  return (
    <div className="container" style={{marginTop: '40px'}}>
      <h2 style={{marginBottom: '30px'}}>Your Quiz History</h2>
      {history.length === 0 ? (
        <p>You haven't taken any quizzes yet.</p>
      ) : (
        <div style={{display: 'grid', gap: '20px'}}>
          {history.map((item) => (
            <div key={item._id} style={{
              background: '#fff', 
              padding: '20px', 
              borderRadius: '15px', 
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h4 style={{fontSize: '1.2rem', marginBottom: '5px'}}>{item.quizTitle}</h4>
                <p style={{color: '#666', fontSize: '0.9rem'}}>{new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString()}</p>
              </div>
              <div style={{textAlign: 'right'}}>
                <div style={{
                  background: '#F5A623', 
                  color: '#fff', 
                  padding: '5px 15px', 
                  borderRadius: '20px', 
                  fontWeight: 'bold',
                  display: 'inline-block',
                  marginBottom: '5px'
                }}>
                  {item.score}/{item.totalQuestions}
                </div>
                <p style={{fontSize: '0.8rem', color: '#4CAF50', fontWeight: '600'}}>Completed</p>
              </div>
            </div>
          ))}
        </div>
      )}
      <button onClick={() => navigate('/')} className="btn btn-outline" style={{marginTop: '30px', width: 'auto'}}>
        Back to Home
      </button>
    </div>
  );
};

export default HistoryPage;
