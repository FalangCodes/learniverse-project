import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation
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
        wrong3: "Hyper Transfer Text Procedure",
      },
    },
    {
      question: "What is a firewall?",
      answers: {
        correct: "A security system that controls incoming and outgoing network traffic",
        wrong1: "A type of malware",
        wrong2: "A hardware for storing data",
        wrong3: "A program that slows down computers",
      },
    },
    {
      question: "What does CPU stand for?",
      answers: {
        correct: "Central Processing Unit",
        wrong1: "Central Programming Unit",
        wrong2: "Computer Processing Unit",
        wrong3: "Core Processing Unit",
      },
    },
    {
      question: "What is an IP address?",
      answers: {
        correct: "A unique address that identifies a device on the internet or a local network",
        wrong1: "An internet protocol for websites",
        wrong2: "A physical location of a server",
        wrong3: "A type of malware",
      },
    },
    {
      question: "What is the purpose of RAM in a computer?",
      answers: {
        correct: "To temporarily store data and instructions currently in use",
        wrong1: "To store permanent data",
        wrong2: "To manage the computer's power supply",
        wrong3: "To execute web applications",
      },
    },
    {
      question: "What does CSS stand for?",
      answers: {
        correct: "Cascading Style Sheets",
        wrong1: "Computer Style Sheets",
        wrong2: "Creative Style Script",
        wrong3: "Computer System Style",
      },
    },
    {
      question: "What is phishing?",
      answers: {
        correct: "A fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity",
        wrong1: "A method for speeding up a network connection",
        wrong2: "A technique used for data compression",
        wrong3: "A programming framework for web development",
      },
    },
    {
      question: "What is the purpose of DNS?",
      answers: {
        correct: "To translate domain names into IP addresses",
        wrong1: "To monitor network traffic",
        wrong2: "To secure data transmissions",
        wrong3: "To store web files for easy access",
      },
    },
    {
      question: "Which protocol is used for sending emails?",
      answers: {
        correct: "SMTP (Simple Mail Transfer Protocol)",
        wrong1: "HTTP (HyperText Transfer Protocol)",
        wrong2: "FTP (File Transfer Protocol)",
        wrong3: "POP (Post Office Protocol)",
      },
    },
    {
      question: "What does GUI stand for?",
      answers: {
        correct: "Graphical User Interface",
        wrong1: "General User Interface",
        wrong2: "Generated User Input",
        wrong3: "Global Unit Interface",
      },
    },
  ];
  

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [timerInterval, setTimerInterval] = useState(null);
  const [result, setResult] = useState("");
  
  const navigate = useNavigate(); // Use useNavigate for routing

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
    setTimeLeft(15); // Reset timer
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
  }, [displayQuestion]);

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
        <>
          <button onClick={restartQuiz}>Restart Quiz</button>
          <button onClick={() => navigate('/games')}>Back to Games</button> {/* Back to Games button */}
        </>
      )}
    </div>
  );
};

export default ITQuiz;
