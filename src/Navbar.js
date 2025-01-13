import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import './Hack.css';

function Navbar() {
  const navigate = useNavigate(); 

  const handleProtectedClick = (path) => {
    // Add your user authentication logic here
    const user = false; // Replace with actual user check
    if (user) {
      navigate(path); 
    } else {
      navigate('/login'); 
    }
  };

  return (
    <div className="header">
      <nav className="navbar">
        <h1>Learniverse</h1>
        <Link to="/home" style={{ textDecoration: 'none' }}>Home<span></span></Link>
        <Link to="/about" style={{ textDecoration: 'none' }}>About<span></span></Link>
        <Link to="/games" style={{ textDecoration: 'none' }}>Games<span></span></Link>
        <Link to="/learn" style={{ textDecoration: 'none' }}>Learn<span></span></Link>
        
        <button onClick={() => handleProtectedClick('/signup')}>
          Sign up
        </button>
        <button onClick={() => handleProtectedClick('/login')}>
          Login
        </button>
      </nav>
    </div>
  );
}

export default Navbar;
