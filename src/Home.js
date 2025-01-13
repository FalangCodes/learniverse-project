import React, { useState, useEffect } from 'react';
import './Home.css';
import Hack from './Navbar';
import Footer from './Footer';
import { Link } from 'react-router-dom';

function Home() {
  const [testimonialIndex, setTestimonialIndex] = useState(0);  // Track the current testimonial index
  const testimonials = [
    { quote: '"Learniverse transformed the way I learn. The gamified elements keep me motivated and engaged!"', author: "- Alex J." },
    { quote: '"A game-changer! I never thought learning could be so fun and interactive!"', author: "- Sarah T." },
    { quote: '"I love the community aspect. It makes learning feel more collaborative and exciting!"', author: "- John D." },
    { quote: '"This platform is the future of learning. Highly recommend it to anyone!"', author: "- Maria K." },
    { quote: '"The personalized learning paths helped me stay on track and reach my goals faster!"', author: "- David B." },
  ];

  // Randomize the testimonials when the component mounts
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * testimonials.length);
    setTestimonialIndex(randomIndex);  // Set the starting index randomly

    const interval = setInterval(() => {
      setTestimonialIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % testimonials.length;
        return nextIndex;
      });
    }, 10000);  // Change testimonial every 10 seconds

    return () => clearInterval(interval);  // Clean up interval on component unmount
  }, [testimonials.length]);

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
          <p>{testimonials[testimonialIndex].quote}</p>
          <footer>{testimonials[testimonialIndex].author}</footer>
        </blockquote>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
