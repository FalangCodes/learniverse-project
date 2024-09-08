import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import './Hack.css';
import Hack from './Hack';
import Footer from './Footer';

function Home() {
  const navigate = useNavigate(); // Initialize useNavigate

  // Example function to handle login and sign up buttons
  const handleButtonClick = () => {
    // Here you can check authentication status, for example
    const isAuthenticated = false; // Replace this with actual authentication check

    if (isAuthenticated) {
      navigate('/games'); // Navigate to /games if authenticated
    } else {
      navigate('/login'); // Navigate to /login if not authenticated
    }
  };

  return (
    <div className="main">
      <Hack />
      
      <section className="hero">
        <p className="fade-in">Welcome to Learniverse</p>
        <br />
        <h2 className="slide-in">Embark on a journey of discovery and learning</h2>
       
        {/* Use Link for navigation */}
        <Link to="/games">
          <button className="cta-btn pulse">Start Your Quest</button>
        </Link>
      </section>

      <section className="features">
        <h2 className="fade-in">Why Choose Learniverse?</h2>
        <div className="feature-item slide-in">
          <h3>Interactive Challenges</h3>
          <p>Engage with interactive challenges that make learning fun and effective.</p>
        </div>
        <div className="feature-item slide-in">
          <h3>Gamified Learning</h3>
          <p>Earn rewards and track your progress as you complete various learning milestones.</p>
        </div>
        <div className="feature-item slide-in">
          <h3>Community Collaboration</h3>
          <p>Join a community of learners, share knowledge, and collaborate on exciting projects.</p>
        </div>
      </section>

      <section className="testimonial">
        <h2 className="fade-in">What Our Users Say</h2>
        <blockquote className="slide-in">
          <p>"Learniverse transformed the way I learn. The gamified elements keep me motivated and engaged!"</p>
          <footer>- Alex J.</footer>
        </blockquote>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
