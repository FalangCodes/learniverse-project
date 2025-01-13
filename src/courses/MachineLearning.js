import React from "react";
import CourseTemplate from "./CourseTemplate"; // Import the template
import Flashcard from "./Flashcard"; // Import the flashcard component
import './CourseTemplate.css'

function MachineLearning() {
    // Sample flashcard data
    const flashcards = [
        { question: "What is machine learning?", answer: "Machine learning is a subset of artificial intelligence that involves the use of algorithms and statistical models to enable computers to improve their performance on a task through experience." },
        { question: "What is supervised learning?", answer: "Supervised learning is a type of machine learning where the model is trained on labeled data, meaning that each training example is paired with an output label." },
        { question: "What is unsupervised learning?", answer: "Unsupervised learning is a type of machine learning where the model is trained on unlabeled data and must find patterns and relationships within the data on its own." },
        { question: "What is reinforcement learning?", answer: "Reinforcement learning is a type of machine learning where an agent learns to make decisions by receiving rewards or penalties for the actions it performs." },
        { question: "What is a neural network?", answer: "A neural network is a machine learning model inspired by the human brain that consists of interconnected layers of nodes, or 'neurons,' used to model complex patterns in data." },
        { question: "What is overfitting?", answer: "Overfitting occurs when a machine learning model learns the details and noise in the training data to the extent that it negatively impacts its performance on new, unseen data." },
        { question: "What is cross-validation?", answer: "Cross-validation is a technique used to assess the performance of a machine learning model by dividing the data into multiple subsets and evaluating the model on different subsets." },
        { question: "What is feature engineering?", answer: "Feature engineering is the process of selecting, modifying, or creating new features from raw data to improve the performance of a machine learning model." },
        { question: "What is a confusion matrix?", answer: "A confusion matrix is a performance measurement tool for classification problems that shows the number of correct and incorrect predictions made by the model." },
        { question: "What is regularization?", answer: "Regularization is a technique used to prevent overfitting in machine learning models by adding a penalty to the model's complexity." }
    ];

    return (
        <CourseTemplate title="Machine Learning">
            <div className="flashcards-container">
                {flashcards.map((flashcard, index) => (
                    <Flashcard key={index} question={flashcard.question} answer={flashcard.answer} />
                ))}
            </div>
        </CourseTemplate>
    );
}

export default MachineLearning;
