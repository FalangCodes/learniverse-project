import React from "react";
import './FAQs.css';
import Navbar from './Navbar';
import Footer from "./Footer";

function FAQs() {
  // Example FAQ data (you can adjust the questions and answers)
  const faqData = [
    { question: "What is Learniverse?", answer: "Learniverse is an online learning platform that combines education with gamified challenges to make learning fun and interactive." },
    { question: "How do I get started?", answer: "Simply sign up, choose your preferred learning path, and start engaging with the challenges and games." },
    { question: "Is Learniverse free to use?", answer: "Yes, we offer both free and premium plans with additional features available for our premium users." },
    { question: "Can I track my progress?", answer: "Absolutely! Learniverse provides a personalized dashboard where you can monitor your progress and achievements." },
    { question: "Can I interact with other learners?", answer: "Yes! You can join the community, share knowledge, and collaborate with other learners on projects." },
  ];

  return (
    <div className="Home">
      <Navbar />
      <section className="faq-section">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        
        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div key={index} className="faq-item">
              <h3 className="faq-question">{faq.question}</h3>
              <p className="faq-answer">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default FAQs;
