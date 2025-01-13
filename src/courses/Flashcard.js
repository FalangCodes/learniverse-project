import React, { useState } from 'react';
import './Flashcard.css';

function Flashcard({ question, answer }) {
    const [flipped, setFlipped] = useState(false);

    const handleFlip = () => {
        setFlipped(!flipped);
    };

    return (
        <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={handleFlip}>
            <div className="front">
                <p>{question}</p>
            </div>
            <div className="back">
                <p>{answer}</p>
            </div>
        </div>
    );
}

export default Flashcard;
