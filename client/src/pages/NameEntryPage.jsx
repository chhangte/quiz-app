import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const NameEntryPage = () => {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [name, setName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/quizzes/${id}`);
        setQuiz(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuiz();
  }, [id]);

  const handleStart = () => {
    if (name.trim()) {
      localStorage.setItem('userName', name);
      navigate(`/quiz/${id}`);
    } else {
      alert('Please enter your name');
    }
  };

  if (!quiz) return <div>Loading...</div>;

  return (
    <div className="container" style={{maxWidth: '800px', textAlign: 'center', marginTop: '40px'}}>
      <button onClick={() => navigate('/')} className="btn btn-outline" style={{marginBottom: '20px', display: 'flex', alignItems: 'center'}}>
        ← Back
      </button>
      <img src={`http://localhost:5000${quiz.image}`} alt={quiz.title} style={{width: '100%', borderRadius: '20px', marginBottom: '40px'}} />
      
      <div style={{maxWidth: '400px', margin: '0 auto'}}>
        <h3 style={{marginBottom: '10px'}}>Enter your name</h3>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          style={{
            width: '100%', 
            padding: '15px', 
            borderRadius: '10px', 
            border: 'none', 
            background: '#E0E0E0',
            marginBottom: '30px',
            fontSize: '1rem'
          }}
        />
        <button onClick={handleStart} className="btn btn-primary">Start Quiz</button>
      </div>
    </div>
  );
};

export default NameEntryPage;
