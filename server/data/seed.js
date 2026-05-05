require('dotenv').config();
const mongoose = require('mongoose');
const Quiz = require('../models/Quiz');

const quizzes = [
  {
    title: "Country names and Flags",
    image: "/images/flags.png",
    category: "General Knowledge",
    questions: [
      {
        questionText: "Which country's flag features a red maple leaf?",
        options: ["USA", "Canada", "Australia", "Brazil"],
        correctAnswer: "Canada"
      },
      {
        questionText: "Which flag has a red circle in the middle of a white background?",
        options: ["South Korea", "China", "Japan", "Vietnam"],
        correctAnswer: "Japan"
      },
      {
        questionText: "Which country's flag is the only one in the world that is not rectangular or square?",
        options: ["Nepal", "Bhutan", "Switzerland", "Vatican City"],
        correctAnswer: "Nepal"
      },
      {
        questionText: "What are the colors of the Italian flag?",
        options: ["Blue, White, Red", "Green, White, Red", "Yellow, Blue, Red", "Black, Red, Gold"],
        correctAnswer: "Green, White, Red"
      },
      {
        questionText: "Which country has a Union Jack on its flag?",
        options: ["USA", "India", "Australia", "South Africa"],
        correctAnswer: "Australia"
      }
    ]
  },
  {
    title: "Countries and Capitals",
    image: "/images/capitals.png",
    category: "Geography",
    questions: [
      {
        questionText: "The capital of India is",
        options: ["Mumbai", "New Delhi", "Kolkata", "Bengaluru"],
        correctAnswer: "New Delhi"
      },
      {
        questionText: "What is the capital of France?",
        options: ["Lyon", "Marseille", "Paris", "Bordeaux"],
        correctAnswer: "Paris"
      },
      {
        questionText: "Which city is the capital of Japan?",
        options: ["Osaka", "Kyoto", "Tokyo", "Hiroshima"],
        correctAnswer: "Tokyo"
      },
      {
        questionText: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        correctAnswer: "Canberra"
      },
      {
        questionText: "What is the capital of Brazil?",
        options: ["Rio de Janeiro", "Sao Paulo", "Brasilia", "Salvador"],
        correctAnswer: "Brasilia"
      }
    ]
  },
  {
    title: "List of Country Capital and Currency",
    image: "/images/currency.png",
    category: "Finance",
    questions: [
      {
        questionText: "What is the currency of the United Kingdom?",
        options: ["Euro", "Dollar", "Pound Sterling", "Yen"],
        correctAnswer: "Pound Sterling"
      },
      {
        questionText: "What is the currency of USA?",
        options: ["Euro", "Dollar", "Pound", "Rupee"],
        correctAnswer: "Dollar"
      },
      {
        questionText: "The Yen is the currency of which country?",
        options: ["China", "South Korea", "Japan", "Thailand"],
        correctAnswer: "Japan"
      },
      {
        questionText: "What is the capital and currency of Germany?",
        options: ["Berlin, Euro", "Munich, Mark", "Frankfurt, Euro", "Hamburg, Mark"],
        correctAnswer: "Berlin, Euro"
      },
      {
        questionText: "What is the currency of India?",
        options: ["Taka", "Kyat", "Rupee", "Rial"],
        correctAnswer: "Rupee"
      }
    ]
  }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB for seeding');
    await Quiz.deleteMany({});
    await Quiz.insertMany(quizzes);
    console.log('Database seeded successfully');
    process.exit();
  })
  .catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
  });
