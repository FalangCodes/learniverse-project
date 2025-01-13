import React from "react";
import './PrivacyPolicy.css'; // You can add specific styles for this page
import Navbar from './Navbar';
import Footer from './Footer';

function PrivacyPolicy() {
  return (
    <div className="privacy-policy">
      <Navbar />
      <section className="content">
        <h1>Privacy Policy</h1>
        <p>
          Welcome to Learniverse. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and disclose information about you when you visit our website and use our services.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          We may collect personal information, such as your name, email address, and payment information when you register or interact with our website. Additionally, we may collect non-personal information such as IP address and browsing behavior.
        </p>
        <h2>2. How We Use Your Information</h2>
        <p>
          The information we collect may be used for purposes such as providing customer support, personalizing your experience, sending promotional emails, and improving our services.
        </p>
        <h2>3. Data Security</h2>
        <p>
          We implement security measures to protect your personal information. However, no method of transmission over the internet or electronic storage is completely secure. While we strive to protect your information, we cannot guarantee its absolute security.
        </p>
        <h2>4. Cookies</h2>
        <p>
          We use cookies to enhance your user experience and analyze website traffic. You can manage your cookie preferences through your browser settings.
        </p>
        <h2>5. Sharing Your Information</h2>
        <p>
          We do not sell or rent your personal information to third parties. We may share information with trusted partners to help us operate our website and provide services.
        </p>
        <h2>6. Your Rights</h2>
        <p>
          You have the right to access, update, or delete your personal information. If you wish to exercise these rights, please contact us using the details provided below.
        </p>
        <h2>7. Changes to This Privacy Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Any changes will be posted on this page, and the "Last Updated" date will be revised accordingly.
        </p>
        <p>If you have any questions about our Privacy Policy, please contact us.</p>
      </section>
      <Footer />
    </div>
  );
}

export default PrivacyPolicy;
