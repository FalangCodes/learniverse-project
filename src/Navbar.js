import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Header() {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  return (
    <div className="header">
      <nav className="navbar">
        {/* Hamburger Menu */}
        <div className="hamburger-menu" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Logo (h1) */}
        <h1>Learniverse</h1>

        {/* Navbar Links */}
        <div className={`navbar-links ${menuActive ? 'active' : ''}`}>
          <Link to="/home">Home<span></span></Link>
          <Link to="/about">About<span></span></Link>
          <Link to="/games">Games<span></span></Link>
          <Link to="/learn">Learn<span></span></Link>
        </div>
      </nav>
    </div>
  );
}

export default Header;
