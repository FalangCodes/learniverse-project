import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import './Hack.css';

function Hack() {
  return (
    <div className="header">
      <nav className="navbar">
        <h1>Learniverse</h1>
        <a href="#">Home<span></span></a>
        <a href="#">About<span></span></a>
        <a href="#">Services<span></span></a>
        <a href="#">Contact<span></span></a>
        <button><Link to="/signup">Sign up</Link></button>
        {/* Use Link component to route to the Login page */}
        <button><Link to="/login">Login</Link></button>
      </nav>
    </div>
  );
}

export default Hack;
