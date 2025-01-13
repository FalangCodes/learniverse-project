import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate hook for navigation
import './Hangman.css'; // Import the CSS file

const Hangman = () => {
  const navigate = useNavigate(); // Initialize the navigate function

  // Define words and hints arrays
  const words = [
    "variable", "data", "programming", "function", "array", "algorithm", "backend", "frontend", "cloud",
    "database", "bug", "encryption", "firewall", "cache", "cookie", "compiler", "framework", "cybersecurity", "malware"
  ];

  const hints = [
    "A placeholder for data that can change during program execution.", "Information processed or stored by a computer.",
    "Writing instructions for a computer", "A reusable block of code", "A collection of elements stored at contiguous memory locations.",
    "A step-by-step set of operations", "The server side of a web application", "The client side of a web application",
    "A virtual storage space on the internet", "An organized collection of data",
    "An error or flaw in software that causes it to behave unexpectedly", "The process of securing data",
    "A system that prevents unauthorized access", "A storage location that holds frequently accessed data to speed up retrieval.",
    "A small file saved by your browser to remember your preferences.", "A program that translates code to machine language",
    "A structure that provides a foundation for software", "The practice of protecting systems and data", "Malicious software"
  ];

  // Initialize state
  const [selectedWord, setSelectedWord] = useState("");
  const [hint, setHint] = useState("");
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [remainingLetters, setRemainingLetters] = useState("abcdefghijklmnopqrstuvwxyz".split(""));

  // Effect hook to start the game
  const startGame = () => {
    const randomIndex = Math.floor(Math.random() * words.length);
    const newWord = words[randomIndex];
    const newHint = hints[randomIndex];

    setSelectedWord(newWord);
    setHint(newHint);
    setGuessedLetters(Array(newWord.length).fill("_"));
    setRemainingLetters("abcdefghijklmnopqrstuvwxyz".split(""));
  };

  useEffect(() => {
    startGame(); // Initialize the game with a random word
  }, [startGame]);

  // Function to handle letter guesses
  const guessLetter = (letter) => {
    const indices = [];
    for (let i = 0; i < selectedWord.length; i++) {
      if (selectedWord[i] === letter) indices.push(i);
    }

    const updatedGuessedLetters = [...guessedLetters];
    indices.forEach(index => {
      updatedGuessedLetters[index] = letter;
    });

    setGuessedLetters(updatedGuessedLetters);
    setRemainingLetters(remainingLetters.filter(l => l !== letter));

    // Check for win
    if (!updatedGuessedLetters.includes("_")) {
      alert(`You won! The word was: ${selectedWord}`);
      startGame(); // Start a new game after winning
    }
  };

  // Function to navigate back to GamePage.js
  const goBackToGamePage = () => {
    navigate('/games'); // Use the navigate function to go back to GamePage
  };

  return (
    <div className="hangman-container">
      <h1 className="hangman-title">Hangman</h1>
      <div className="hangman-word">{guessedLetters.join(" ")}</div>
      <div className="hangman-letters">
        {remainingLetters.map(letter => (
          <span
            key={letter}
            className="hangman-letter"
            onClick={() => guessLetter(letter)}
          >
            {letter}
          </span>
        ))}
      </div>
      <div className="hangman-hint">Hint: {hint}</div>
      <button id="reset-button" onClick={goBackToGamePage}>Back to Game Page</button>
    </div>
  );
};

export default Hangman;
