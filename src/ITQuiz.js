import React, { useState, useEffect } from 'react';
import './ITQuiz.css';

const ITQuiz = () => {
  // Define questions and answers
  const questions = [
    {
      question: "What does HTTP stand for?",
      answers: {
        correct: "HyperText Transfer Protocol",
        wrong1: "HyperText Translation Process",
        wrong2: "HyperLink Transfer Protocol",
        wrong3: "Hyper Transfer Text Procedure"
      }
    },
    {
      question: "What is a firewall?",
      answers: {
        correct: "A security system that controls incoming and outgoing network traffic",
        wrong1: "A type of malware",
        wrong2: "A hardware for storing data",
        wrong3: "A program that slows down computers"
      }
    },
    // Add more questions here...
  ];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [timerInterval, setTimerInterval] = useState(null);
  const [result, setResult] = useState("");

  // Function to start the countdown timer
  const startTimer = () => {
    const interval = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(interval);
          checkAnswer('timeout');
          return 10;
        }
        return prevTime - 1;
      });
    }, 1000);
    setTimerInterval(interval);
  };

  // Function to display the current question
  const displayQuestion = () => {
    setResult(""); // Clear result message
    setTimeLeft(10); // Reset timer
    clearInterval(timerInterval); // Clear existing timer
    startTimer(); // Start new timer
  };

  // Function to handle answer check
  const checkAnswer = (answer) => {
    clearInterval(timerInterval); // Stop the timer

    if (answer === 'correct') {
      setScore((prevScore) => prevScore + 1);
      setResult("Correct!");
    } else if (answer === 'timeout') {
      setResult("Time's up!");
    } else {
      setResult("Wrong!");
    }

    setTimeout(() => {
      setResult("");
      setCurrentQuestionIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex < questions.length) {
          return nextIndex;
        } else {
          endQuiz();
          return prevIndex;
        }
      });
    }, 1000);
  };

  // Function to end the quiz and show the final score
  const endQuiz = () => {
    clearInterval(timerInterval); // Clear timer
    setResult(`Quiz Completed! Your score: ${score} out of ${questions.length}`);
  };

  // Function to restart the quiz
  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    displayQuestion();
  };

  useEffect(() => {
    displayQuestion();
  }, []);

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="quiz-container">
      <h2 className="quiz-question">{currentQuestion.question}</h2>
      <div className="quiz-answers">
        {Object.values(currentQuestion.answers).map((answer, index) => (
          <button
            key={index}
            onClick={() => checkAnswer(index === 0 ? 'correct' : 'wrong')}
          >
            {answer}
          </button>
        ))}
      </div>
      <p className="quiz-timer">Time Left: {timeLeft}</p>
      <p className="quiz-result">{result}</p>
      {result.includes("Quiz Completed!") && (
        <button onClick={restartQuiz}>Restart Quiz</button>
      )}
    </div>
  );
};

export default ITQuiz;
