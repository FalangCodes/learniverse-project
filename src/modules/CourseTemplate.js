import React from "react";
import Header from "../Header";
import "./CourseTemplate.css"

function CourseTemplate({ title, children }) {
    return (
        <div>
            <Header />
            <div className="course-container">
                <br/>
                <h2>{title}</h2>
                {children}
            </div>
        </div>
    );
}

export default CourseTemplate;
