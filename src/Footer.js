import React from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer>
      <div className="left">
        <ul>
          <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          <li><Link to="/terms-of-service">Terms of Service</Link></li>
          <li><Link to="/faqs">FAQs</Link></li>
        </ul>
      </div>

      <div className="center">
        <ul>
          <li>© 2024 Learniverse</li>
        </ul>
      </div>

      <div className="right">
        <ul>
          {/* GitHub and LinkedIn Icons */}
          <li>
            <a href="https://github.com/FalangCodes/" target="_blank" rel="noopener noreferrer">
              <FaGithub size={30} color="white" />
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/kgotsofalang-kakudi-822214230/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin size={30} color="white" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
