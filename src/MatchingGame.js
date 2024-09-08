import React, { useState } from 'react';
import './MatchingGame.css'; // Make sure to add the necessary CSS

const MatchingGame = () => {
    const [matches, setMatches] = useState({});
    const [result, setResult] = useState('');

    const terms = [
        { id: 'term1', text: 'Firewall' },
        { id: 'term2', text: 'Algorithm' },
        { id: 'term3', text: 'Cache' },
    ];

    const definitions = [
        { id: 'def1', text: 'Protects network' },
        { id: 'def2', text: 'Set of rules for calculations' },
        { id: 'def3', text: 'Temporary storage for fast data access' },
    ];

    // Shuffle terms on initial load
    const shuffledTerms = [...terms].sort(() => 0.5 - Math.random());

    const handleDragStart = (e) => {
        e.dataTransfer.setData("text", e.target.id);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const termId = e.dataTransfer.getData("text");
        const defId = e.target.id;

        if (!termId || !defId) return;

        setMatches((prevMatches) => {
            const updatedMatches = {
                ...prevMatches,
                [defId]: termId,
            };

            checkMatch(defId, termId);

            return updatedMatches;
        });
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const checkMatch = (defId, termId) => {
        const correctMatches = {
            def1: 'term1',
            def2: 'term2',
            def3: 'term3',
        };

        if (correctMatches[defId] === termId) {
            setResult("Correct match!");
        } else {
            setResult("Wrong match, try again!");
        }
    };

    const resetGame = () => {
        setMatches({});
        setResult('');
    };

    return (
        <div id="matching-game">
            <div className="terms">
                {shuffledTerms.map(term => (
                    <p
                        key={term.id}
                        id={term.id}
                        draggable
                        onDragStart={handleDragStart}
                        className="draggable-term"
                    >
                        {term.text}
                    </p>
                ))}
            </div>

            <div className="definitions">
                {definitions.map(def => (
                    <p
                        key={def.id}
                        id={def.id}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        className={`definition-box ${matches[def.id] ? 'filled' : ''}`}
                    >
                        {def.text}
                    </p>
                ))}
            </div>

            <p id="result" className={`result ${result.includes('Correct') ? 'correct' : 'incorrect'}`}>
                {result || "Make your match!"}
            </p>

            <button className="reset-button" onClick={resetGame}>Reset Game</button>
        </div>
    );
};

export default MatchingGame;
