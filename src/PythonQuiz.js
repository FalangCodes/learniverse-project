import React, { useState } from 'react';
import './PythonQuiz.css';

const PythonQuiz = () => {
  const questions = [
    {
      question: "What is Python?",
      options: [
        "A programming language",
        "A type of snake",
        "A data science tool"
      ],
      correctAnswer: "A programming language"
    },
    {
      question: "Why is Python popular in data science?",
      options: [
        "It is fast and efficient",
        "It is easy to learn and has powerful libraries",
        "It is the only option for data science"
      ],
      correctAnswer: "It is easy to learn and has powerful libraries"
    },
    {
      question: "What is a 'library' in Python?",
      options: [
        "A collection of books",
        "A collection of useful code you can reuse",
        "A place to store data"
      ],
      correctAnswer: "A collection of useful code you can reuse"
    },
    {
      question: "Which Python library is commonly used for data analysis?",
      options: [
        "NumPy",
        "Pandas",
        "Matplotlib"
      ],
      correctAnswer: "Pandas"
    },
    {
      question: "What is data visualization?",
      options: [
        "Using charts or graphs to represent data",
        "Cleaning data",
        "Storing data in files"
      ],
      correctAnswer: "Using charts or graphs to represent data"
    },
    {
      question: "What can you do with Python in Data Science?",
      options: [
        "Analyze and visualize data",
        "Write documents",
        "Create websites"
      ],
      correctAnswer: "Analyze and visualize data"
    },
    {
      question: "Which of the following is a Python data structure?",
      options: [
        "DataFrame",
        "HTML",
        "Document"
      ],
      correctAnswer: "DataFrame"
    },
    {
      question: "What is a DataFrame?",
      options: [
        "A table-like structure to store data",
        "A type of file",
        "A visualization tool"
      ],
      correctAnswer: "A table-like structure to store data"
    },
    {
      question: "What is machine learning?",
      options: [
        "A type of AI where machines learn from data",
        "A method to clean data",
        "A programming language"
      ],
      correctAnswer: "A type of AI where machines learn from data"
    },
    {
      question: "What is the first step in any data science project?",
      options: [
        "Collecting and understanding the data",
        "Visualizing the data",
        "Cleaning the data"
      ],
      correctAnswer: "Collecting and understanding the data"
    }
  ];

  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState("");

  const handleOptionChange = (questionIndex, value) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: value }));
  };

  const submitQuiz = () => {
    const correctAnswers = questions.reduce((count, question, index) => {
      if (answers[index] === question.correctAnswer) {
        return count + 1;
      }
      return count;
    }, 0);

    setResult(`You got ${correctAnswers} out of ${questions.length} correct.`);
  };

  return (
    <div className="quiz-container">
      <h1>Introduction to Python in Data Science</h1>
      <form id="quizForm">
        {questions.map((question, index) => (
          <div className="question" key={index}>
            <p>{index + 1}. {question.question}</p>
            {question.options.map((option, idx) => (
              <div key={idx}>
                <input
                  type="radio"
                  name={`q${index}`}
                  value={option}
                  onChange={() => handleOptionChange(index, option)}
                  checked={answers[index] === option}
                />
                {option}
              </div>
            ))}
          </div>
        ))}
        <button type="button" onClick={submitQuiz}>Submit Quiz</button>
      </form>
      {result && <div id="result" className={`result ${result.includes("correct") ? 'win' : 'fail'}`}>{result}</div>}
    </div>
  );
};

export default PythonQuiz;
