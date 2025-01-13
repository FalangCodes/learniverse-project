import React from "react";
import './InsideCourse.css'; // Import the CSS file
import Header from "../Header"; // Ensure correct import
import { Link } from "react-router-dom"; // Import Link for navigation

function InsideCourse() {
    return (
        <div>
            <Header />
            <div className="body-container">
                <br/><br/>
                <h2>What would you like to learn?</h2>
                <br/><br/>
                <div className="courses-grid">
                    {/* Clickable frames */}
                    <Link to="/information-technology" className="course-card">
                        Information Technology
                    </Link>
                    <Link to="/data-sciences" className="course-card">
                        Data Sciences
                    </Link>
                    <Link to="/python" className="course-card">
                        Python
                    </Link>
                    <Link to="/entrepreneurship" className="course-card">
                        Entrepreneurship
                    </Link>
                    <Link to="/machine-learning" className="course-card">
                        Machine Learning
                    </Link>
                    <Link to="/java" className="course-card">
                        Java
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default InsideCourse;
