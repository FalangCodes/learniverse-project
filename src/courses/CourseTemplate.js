import React from "react";
import Header from "../Navbar";
import "./CourseTemplate.css";

function CourseTemplate({ title, children }) {
    return (
        <div>
            <Header />
            <div className="course-container"> 
                <br /><br/><br/><br/>
                <h2>{title}</h2>
                <br/>
                {children}
            </div>
        </div>
    );
}

export default CourseTemplate;
