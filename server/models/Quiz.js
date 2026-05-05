const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true }
});

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: { type: String, required: true },
  questions: [questionSchema],
  category: { type: String, required: true }
});

module.exports = mongoose.model('Quiz', quizSchema);
