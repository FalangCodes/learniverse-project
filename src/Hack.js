import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import './Hack.css';

function Hack() {
  return (
    <div className="header">
      <nav className="navbar">
        <h1>Learniverse</h1>
        <Link to="/home" style={{ textDecoration: 'none' }}>Home<span></span></Link>
        <Link to="/about" style={{ textDecoration: 'none' }}>About<span></span></Link>
        <Link to="/services" style={{ textDecoration: 'none' }}>Services<span></span></Link>
        <Link to="/learn" style={{ textDecoration: 'none' }}>Learn<span></span></Link>
        
        {/* Use Link components to route to the Signup and Login pages */}
        <button>
          <Link to="/signup" style={{ textDecoration: 'none', color: 'inherit' }}>Sign up</Link>
        </button>
        <button>
          <Link to="/login" style={{ textDecoration: 'none', color: 'inherit' }}>Login</Link>
        </button>
      </nav>
    </div>
  );
}

export default Hack;
