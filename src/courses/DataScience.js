import React from "react";
import CourseTemplate from "./CourseTemplate"; // Import the template
import Flashcard from "./Flashcard"; // Import the flashcard component
import './CourseTemplate.css'

function DataScience() {
    // Sample flashcard data
    const flashcards = [
        { question: "What is data science?", answer: "Data science is the field that uses scientific methods, processes, and systems to extract knowledge and insights from data." },
        { question: "What is a dataset?", answer: "A dataset is a collection of related sets of information composed of separate elements but can be manipulated as a unit by a computer." },
        { question: "What is a data frame?", answer: "A data frame is a two-dimensional, size-mutable, and potentially heterogeneous tabular data structure with labeled axes (rows and columns)." },
        { question: "What is machine learning?", answer: "Machine learning is a type of artificial intelligence that allows software applications to become more accurate at predicting outcomes without being explicitly programmed." },
        { question: "What is a neural network?", answer: "A neural network is a network of artificial neurons that attempts to simulate the way the human brain analyzes and processes information." },
        { question: "What is regression analysis?", answer: "Regression analysis is a statistical process for estimating the relationships among variables." },
        { question: "What is classification?", answer: "Classification is a machine learning task of predicting the class or category of an object." },
        { question: "What is data cleaning?", answer: "Data cleaning is the process of correcting or removing inaccurate records from a dataset." },
        { question: "What is overfitting?", answer: "Overfitting occurs when a model learns the details and noise in the training data to the extent that it negatively impacts the performance of the model on new data." },
        { question: "What is exploratory data analysis (EDA)?", answer: "Exploratory Data Analysis (EDA) is the approach of analyzing data sets to summarize their main characteristics often using visual methods." }
    ];

    return (
        <CourseTemplate title="Data Science">
            <div className="flashcards-container">
                {flashcards.map((flashcard, index) => (
                    <Flashcard key={index} question={flashcard.question} answer={flashcard.answer} />
                ))}
            </div>
        </CourseTemplate>
    );
}

export default DataScience;
