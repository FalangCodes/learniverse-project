import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar'; 
import Home from './Home';
import InsideCourse from './courses/CourseCards';
import About from './About';
import Java from './courses/Java';
import DataScience from './courses/DataScience';
import Entrepreneurship from './courses/Entrepreneurship';
import MachineLearning from './courses/MachineLearning';
import Python from './courses/Python';
import IT from './courses/IT';
import Hangman from './games/Hangman';
import GamePage from './games/GamePage';
import ITQuiz from './games/ITQuiz';
import PythonQuiz from './games/PythonQuiz';
import MatchingGame from './games/MatchingGame';
import WordScramble from './games/WordScramblePuzzle';
import FAQs from './FAQs';
import TermsOfService from './TermsOfService';
import PrivacyPolicy from './PrivacyPolicy';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/learn" element={<InsideCourse />} />
        <Route path="/about" element={<About />} />
        <Route path="/games" element={<GamePage />} />
        <Route path="/information-technology" element={<IT />} />
        <Route path="/data-sciences" element={<DataScience />} />
        <Route path="/entrepreneurship" element={<Entrepreneurship />} />
        <Route path="/machine-learning" element={<MachineLearning />} />
        <Route path="/python" element={<Python />} />
        <Route path="/java" element={<Java />} />
        <Route path="/g-hangman" element={<Hangman />} />
        <Route path="/g-itgame" element={<ITQuiz />} />
        <Route path="/g-python" element={<PythonQuiz />} />
        <Route path="/g-matching-game" element={<MatchingGame />} />
        <Route path="/g-word-scramble" element={<WordScramble />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
    </Router>
  );
}

export default App;
