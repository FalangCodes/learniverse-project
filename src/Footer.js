import React from 'react';
import './Footer.css';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer>
      <div className="left">
        <ul>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Service</a></li>
          <li><a href="#">FAQs</a></li>
        </ul>
      </div>

      <div className="center">
        <ul>
          <li><a href="#">© 2024 Learniverse</a></li>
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
