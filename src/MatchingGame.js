// MatchingGame.jsx
import React, { useState } from 'react';
import './MatchingGame.css';

const MatchingGame = () => {
    const [matches, setMatches] = useState({});

    const handleDragStart = (e) => {
        e.dataTransfer.setData("text", e.target.id);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const termId = e.dataTransfer.getData("text");
        const defId = e.target.id;

        setMatches((prevMatches) => ({
            ...prevMatches,
            [defId]: termId,
        }));
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const checkMatch = () => {
        const correctMatches = {
            def1: 'term1',
            def2: 'term2',
            def3: 'term3',
        };

        return Object.keys(correctMatches).every(defId => 
            matches[defId] === correctMatches[defId]
        );
    };

    return (
        <div id="matching-game">
            <div className="terms">
                <p
                    draggable
                    onDragStart={handleDragStart}
                    id="term1"
                >
                    Firewall
                </p>
                <p
                    draggable
                    onDragStart={handleDragStart}
                    id="term2"
                >
                    Algorithm
                </p>
                <p
                    draggable
                    onDragStart={handleDragStart}
                    id="term3"
                >
                    Cache
                </p>
            </div>
            <div className="definitions">
                <p
                    id="def1"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                >
                    Protects network
                </p>
                <p
                    id="def2"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                >
                    Set of rules for calculations
                </p>
                <p
                    id="def3"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                >
                    Temporary storage for fast data access
                </p>
            </div>
            <p id="result">
                {checkMatch() ? "Correct match!" : "Wrong match, try again!"}
            </p>
        </div>
    );
};

export default MatchingGame;
