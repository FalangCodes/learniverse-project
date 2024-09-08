import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import './Header-courses.css'; // Ensure correct import

function Header() {
  return (
    <div className="header">
      <nav className="navbar">
        <h1>Learniverse</h1>
        <Link to="/home">Home<span></span></Link>
        <Link to="/about">About<span></span></Link>
        <Link to="/services">Services<span></span></Link>
        <Link to="/Learn">Learn<span></span></Link>
        
        {/* Use Link components to route to the Signup and Login pages */}
        <button>
          <Link to="/signup">Sign up</Link>
        </button>
        <button>
          <Link to="/login">Login</Link>
        </button>
      </nav>
    </div>
  );
}

export default Header;
