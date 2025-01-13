import React from "react";
import CourseTemplate from "./CourseTemplate"; // Import the template
import Flashcard from "./Flashcard"; // Import the flashcard component
import './CourseTemplate.css'

function IT() {
    // Sample flashcard data
    const flashcards = [
        { question: "What is a network?", answer: "A network is a group of interconnected computers that can share resources." },
        { question: "What does HTTP stand for?", answer: "HTTP stands for Hypertext Transfer Protocol." },
        { question: "What is a database?", answer: "A database is an organized collection of structured information or data." },
        { question: "What is an IP address?", answer: "An IP address is a unique address that identifies a device on the internet or a local network." },
        { question: "What is cloud computing?", answer: "Cloud computing is the delivery of computing services over the internet." },
        { question: "What is a firewall?", answer: "A firewall is a network security system that monitors and controls incoming and outgoing network traffic." },
        { question: "What is cybersecurity?", answer: "Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks." },
        { question: "What is an operating system?", answer: "An operating system is software that manages computer hardware and software resources." },
        { question: "What is a server?", answer: "A server is a computer that provides data to other computers." },
        { question: "What is encryption?", answer: "Encryption is the process of converting data into a code to prevent unauthorized access." }
    ];

    return (
        <CourseTemplate title="Information Technology">
            <div className="flashcards-container">
                {flashcards.map((flashcard, index) => (
                    <Flashcard key={index} question={flashcard.question} answer={flashcard.answer} />
                ))}
            </div>
        </CourseTemplate>
    );
}

export default IT;
