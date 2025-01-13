import React from "react";
import CourseTemplate from "./CourseTemplate"; // Import the template
import Flashcard from "./Flashcard"; // Import the flashcard component
import './CourseTemplate.css'

function Python() {
    // Sample flashcard data
    const flashcards = [
        { question: "What is Python?", answer: "Python is an interpreted, high-level, general-purpose programming language known for its readability and simplicity." },
        { question: "What are Python's built-in data types?", answer: "Python's built-in data types include int, float, str (string), list, tuple, dict (dictionary), set, and bool." },
        { question: "What is a Python list?", answer: "A Python list is a mutable, ordered collection of items that can hold elements of different types." },
        { question: "What is a tuple in Python?", answer: "A tuple is an immutable, ordered collection of items that can hold elements of different types." },
        { question: "What are functions in Python?", answer: "Functions in Python are reusable blocks of code that perform a specific task. They are defined using the `def` keyword." },
        { question: "What is a dictionary in Python?", answer: "A dictionary is a mutable, unordered collection of key-value pairs, where each key is unique." },
        { question: "What is a Python module?", answer: "A Python module is a file containing Python code that defines functions, classes, and variables, and can be imported into other modules or scripts." },
        { question: "What is exception handling in Python?", answer: "Exception handling in Python is done using `try`, `except`, `else`, and `finally` blocks to handle runtime errors gracefully." },
        { question: "What are list comprehensions?", answer: "List comprehensions provide a concise way to create lists by applying an expression to each item in an iterable." },
        { question: "What is PEP 8?", answer: "PEP 8 is the Python Enhancement Proposal which provides guidelines and best practices on how to write Python code." }
    ];

    return (
        <CourseTemplate title="Python Programming">
            <div className="flashcards-container">
                {flashcards.map((flashcard, index) => (
                    <Flashcard key={index} question={flashcard.question} answer={flashcard.answer} />
                ))}
            </div>
        </CourseTemplate>
    );
}

export default Python;
