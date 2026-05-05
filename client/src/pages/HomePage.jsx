import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const HomePage = () => {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/quizzes');
        setQuizzes(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuizzes();
  }, []);

  return (
    <div className="container">
      <h2 style={{marginTop: '40px', fontSize: '2rem'}}>Play exciting quizes to train your brain</h2>
      <div className="quiz-grid">
        {quizzes.map(quiz => (
          <div key={quiz._id} className="quiz-card">
            <img src={`http://localhost:5000${quiz.image}`} alt={quiz.title} />
            <p>{quiz.questions.length} Questions</p>
            <Link to={`/enter-name/${quiz._id}`} className="btn btn-primary" style={{display: 'block', textAlign: 'center', textDecoration: 'none'}}>
              Start Quiz
            </Link>
          </div>
        ))}
      </div>
      <div style={{textAlign: 'center', margin: '40px 0'}}>
        <button className="btn btn-primary" style={{width: 'auto'}}>Load more</button>
      </div>
    </div>
  );
};

export default HomePage;
