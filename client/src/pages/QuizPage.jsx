import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';

const QuizPage = () => {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const { user } = useContext(AuthContext);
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

  const handleOptionClick = (option) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = option;
    setAnswers(newAnswers);
    
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const finishQuiz = async (finalAnswers) => {
    let score = 0;
    const results = quiz.questions.map((q, index) => {
      const isCorrect = finalAnswers[index] === q.correctAnswer;
      if (isCorrect) score++;
      return {
        questionText: q.questionText,
        userAnswer: finalAnswers[index] || 'Skipped',
        correctAnswer: q.correctAnswer,
        isCorrect
      };
    });
    
    // Save locally for the result page
    localStorage.setItem('quizScore', score);
    localStorage.setItem('totalQuestions', quiz.questions.length);
    localStorage.setItem('quizResults', JSON.stringify(results));

    // Save to backend if user is logged in
    if (user) {
      try {
        await axios.post('http://localhost:5000/api/results', {
          quizId: quiz._id,
          quizTitle: quiz.title,
          score,
          totalQuestions: quiz.questions.length,
          results
        });
      } catch (err) {
        console.error('Failed to save result to history', err);
      }
    }
    
    navigate('/result');
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSkip = () => {
    const newAnswers = [...answers];
    if (!newAnswers[currentQuestionIndex]) {
      newAnswers[currentQuestionIndex] = 'Skipped';
    }
    setAnswers(newAnswers);

    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz(newAnswers);
    }
  };

  if (!quiz) return <div className="container">Loading quiz...</div>;

  const currentQuestion = quiz.questions[currentQuestionIndex];

  return (
    <div className="container" style={{marginTop: '40px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h2>{currentQuestionIndex + 1}. {currentQuestion.questionText}</h2>
        <button onClick={() => navigate('/')} className="btn btn-danger" style={{width: 'auto'}}>Stop Quiz</button>
      </div>

      <div className="options-grid">
        {currentQuestion.options.map((option, index) => (
          <motion.button 
            key={index}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="option-btn"
            onClick={() => handleOptionClick(option)}
          >
            {String.fromCharCode(97 + index)}. {option}
          </motion.button>
        ))}
      </div>

      <div className="quiz-controls">
        <button onClick={handlePrevious} className="btn btn-primary" disabled={currentQuestionIndex === 0} style={{width: 'auto', background: '#4A90E2'}}>
          Previous
        </button>
        <button onClick={handleSkip} className="btn btn-dark" style={{width: 'auto'}}>
          Skip
        </button>
      </div>
    </div>
  );
};

export default QuizPage;
