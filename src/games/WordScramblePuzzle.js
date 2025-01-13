import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation
import './WordScramble.css';

const WordScramble = () => {
    const words = ["algorithm", "backend", "frontend", "cloud", "database", "compiler", "encryption", "framework", "protocol", "virtualization"];
    const [selectedWord, setSelectedWord] = useState('');
    const [scrambledWord, setScrambledWord] = useState('');
    const [guess, setGuess] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate(); // Initialize useNavigate for navigation

    useEffect(() => {
        generateNewWord();
    }, [generateNewWord]);

    const scrambleWord = (word) => {
        return word.split('').sort(() => 0.5 - Math.random()).join('');
    };

    const generateNewWord = () => {
        const newWord = words[Math.floor(Math.random() * words.length)];
        setSelectedWord(newWord);
        setScrambledWord(scrambleWord(newWord));
        setMessage('');
        setGuess('');
    };

    const handleSubmitGuess = () => {
        if (guess.toLowerCase() === selectedWord) {
            setMessage('Congratulations! You guessed the word!');
            setTimeout(generateNewWord, 2000); // Load new word after 2 seconds
        } else {
            setMessage('Incorrect guess. Try again!');
        }
        setGuess('');
    };

    const handleBackToGames = () => {
        navigate('/games'); // Use navigate to go back to the games page
    };

    return (
        <div className="word-scramble-container">
            <h1>Word Scramble Puzzle</h1>
            <div className="scrambled-word">{scrambledWord}</div>
            <input
                type="text"
                className="guess-input"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="Your guess"
            />
            <button className="submit-button" onClick={handleSubmitGuess}>Submit Guess</button>
            <div className="message">{message}</div>
            <button className="back-button" onClick={handleBackToGames}>Back to Games Page</button> {/* Back to Games Page Button */}
        </div>
    );
};

export default WordScramble;
