import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hack from './Hack'; // Import Hack component
import Home from './Home';
import Login from './Login';
import Signup from './Signup';
import InsideCourse from './InsideCourse';
import About from './About';
import Java from  './modules/Java'
import DataScience from  './modules/DataScience'
import Entrepreneurship from  './modules/Entrepreneurship'
import MachineLearning from  './modules/MachineLearning'
import Python from  './modules/Python'
import IT from  './modules/IT'
import Hangman from './Hangman'
import GamePage from './GamePage'
import ITQuiz from './ITQuiz'
import PythonQuiz from './PythonQuiz'
import MatchingGame from './MatchingGame'
import WordScramble from './WordScramblePuzzle'


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Hack />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/learn" element={<InsideCourse />} />
        <Route path="/about" element={<About />} />
        <Route path="/games" element={<GamePage />} />
        <Route path="/information-technology" element={<IT />} />
        <Route path="/data-sciences" element={<DataScience />} />
        <Route path="/entrepreneurship" element={<Entrepreneurship />} />
        <Route path="/machine-learning" element={<MachineLearning />} />
        <Route path="/python" element={<Python />} />
        <Route path="/java" element={<Java />} />
        <Route path="/games" element={<GamePage />} />
        <Route path="/g-hangman" element={<Hangman />} />  
        <Route path="/g-itgame" element={<ITQuiz />} />  
        <Route path="/g-python" element={<PythonQuiz />} /> 
        <Route path="/g-matching-game" element={<MatchingGame />} /> 
        <Route path="/g-word-scramble" element={<WordScramble />} /> 
      </Routes>
    </Router>
  );
}

export default App;
