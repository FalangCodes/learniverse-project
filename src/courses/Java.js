import React from "react";
import CourseTemplate from "./CourseTemplate"; // Import the template
import Flashcard from "./Flashcard"; // Import the flashcard component
import './CourseTemplate.css'

function Java() {
    // Sample flashcard data
    const flashcards = [
        { question: "What is Java?", answer: "Java is a high-level, class-based, object-oriented programming language that is designed to have as few implementation dependencies as possible." },
        { question: "What is JVM?", answer: "JVM stands for Java Virtual Machine. It is an abstract machine that provides the runtime environment for Java bytecode to be executed." },
        { question: "What is a class in Java?", answer: "A class is a blueprint from which individual objects are created. It can contain fields (attributes) and methods (functions)." },
        { question: "What is an object in Java?", answer: "An object is an instance of a class. It represents a real-world entity and can have attributes and methods associated with it." },
        { question: "What is inheritance in Java?", answer: "Inheritance is a mechanism where one class acquires the properties (fields) and behaviors (methods) of another class." },
        { question: "What is polymorphism?", answer: "Polymorphism is the ability of a variable, function, or object to take on multiple forms. It allows methods to do different things based on the object it is acting upon." },
        { question: "What is encapsulation?", answer: "Encapsulation is the concept of wrapping data (attributes) and methods (functions) into a single unit or class and restricting access to some of the object's components." },
        { question: "What is abstraction?", answer: "Abstraction is the concept of hiding the complex implementation details and showing only the essential features of an object." },
        { question: "What is an interface in Java?", answer: "An interface is a reference type in Java that can contain only constants, method signatures, default methods, static methods, and nested types. It is used to achieve abstraction and multiple inheritance." },
        { question: "What is exception handling?", answer: "Exception handling is a mechanism to handle runtime errors, allowing the normal flow of the application to continue. It is achieved using try, catch, and finally blocks." }
    ];

    return (
        <CourseTemplate title="Java Programming">
            <div className="flashcards-container">
                {flashcards.map((flashcard, index) => (
                    <Flashcard key={index} question={flashcard.question} answer={flashcard.answer} />
                ))}
            </div>
        </CourseTemplate>
    );
}

export default Java;
