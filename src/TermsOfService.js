import React from 'react';
import './TermsOfService.css'; // Add custom CSS for styling
import Navbar from './Navbar';
import Footer from './Footer';

function TermsOfService() {
  return (
    <div className="terms-of-service">
      <Navbar />
      <section className="terms-content">
        <h2>Terms of Service</h2>
        <p>Welcome to Learniverse! By using our platform, you agree to the following terms and conditions:</p>
        <h3>1. Acceptance of Terms</h3>
        <p>By accessing or using the Learniverse website, you agree to comply with these terms. If you do not agree, please do not use the website.</p>
        
        <h3>2. User Responsibilities</h3>
        <p>You are responsible for maintaining the confidentiality of your account and ensuring all activities performed on the site comply with our policies.</p>

        <h3>3. Privacy Policy</h3>
        <p>Our privacy practices are outlined in our Privacy Policy, which governs the collection and usage of your personal information. You can review it <a href="/privacy-policy">here</a>.</p>

        <h3>4. Termination of Access</h3>
        <p>We reserve the right to terminate your access to Learniverse at any time if we believe you are violating the terms outlined here.</p>

        {/*will add more*/}
      </section>
      <Footer />
    </div>
  );
}

export default TermsOfService;
