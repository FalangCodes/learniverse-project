import React from "react";
import './GamePage.css'; // Updated to match the component's name
import Header from "./Header";
import { Link } from 'react-router-dom';
import Footer from "./Footer";

function GamePage() {
    return (
        <div>
            <Header />
            <br/><br/><br/><br/><br/>
            <div className="game-container">
                <div className="game-grid">
                    {/* Clickable frames */}
                    <Link to="/g-hangman" className="game-card">
                        Hangman
                    </Link>
                    <Link to="/g-itgame" className="game-card">
                        IT Quiz
                    </Link>  
                    <Link to="/g-python" className="game-card">
                        Quiz
                    </Link>    
                    <Link to="/g-matching-game" className="game-card">
                        Matching Game
                    </Link>
                </div>
            </div>
            <Footer/>
        </div>
    );
}

export default GamePage;
