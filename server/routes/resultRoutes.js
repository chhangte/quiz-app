const express = require('express');
const router = express.Router();
const Result = require('../models/Result');
const auth = require('../middleware/authMiddleware');

// Store result
router.post('/', auth, async (req, res) => {
  try {
    const { quizId, quizTitle, score, totalQuestions, results } = req.body;
    const newResult = new Result({
      userId: req.user.id,
      quizId,
      quizTitle,
      score,
      totalQuestions,
      results
    });
    await newResult.save();
    res.json(newResult);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user's previous results
router.get('/history', auth, async (req, res) => {
  try {
    const history = await Result.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
