import React from 'react';
import { useNavigate } from 'react-router-dom';

const ResultPage = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'User';
  const score = localStorage.getItem('quizScore') || 0;
  const total = localStorage.getItem('totalQuestions') || 0;
  const results = JSON.parse(localStorage.getItem('quizResults') || '[]');

  return (
    <div className="container result-container" style={{maxWidth: '800px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px'}}>
        <h2 style={{fontSize: '1.5rem'}}>Quiz Completed</h2>
        <button onClick={() => navigate('/')} className="btn btn-danger" style={{width: 'auto'}}>Close</button>
      </div>

      <h1 style={{fontSize: '2.5rem', fontWeight: 'bold'}}>{userName}</h1>
      <h2 style={{fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px'}}>Your Score is</h2>

      <div className="score-badge">
        {score}/{total}
      </div>

      <div style={{marginTop: '60px', textAlign: 'left'}}>
        <h3 style={{marginBottom: '30px', fontSize: '1.8rem', textAlign: 'center'}}>Review Your Answers</h3>
        {results.map((res, index) => (
          <div key={index} style={{
            background: '#fff', 
            padding: '20px', 
            borderRadius: '15px', 
            marginBottom: '20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            borderLeft: `5px solid ${res.isCorrect ? '#4CAF50' : '#F44336'}`
          }}>
            <p style={{fontWeight: '600', fontSize: '1.1rem', marginBottom: '10px'}}>{index + 1}. {res.questionText}</p>
            <p style={{color: res.isCorrect ? '#4CAF50' : '#F44336', marginBottom: '5px'}}>
              <strong>Your Answer:</strong> {res.userAnswer}
            </p>
            {!res.isCorrect && (
              <p style={{color: '#4CAF50'}}>
                <strong>Correct Answer:</strong> {res.correctAnswer}
              </p>
            )}
          </div>
        ))}
      </div>

      <button onClick={() => navigate('/')} className="btn btn-primary" style={{width: 'auto', padding: '15px 40px', marginTop: '40px'}}>
        Play more quiz
      </button>
    </div>
  );
};

export default ResultPage;
