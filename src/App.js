import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hack from './Hack';
import Footer from './Footer';
import Home from './Home';
import Login from './Login';
import './App.css';

function App() {
  return (
    <Router>
      <div>
        <Hack />
        {/* Define the routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
