import React from 'react'
import { useEffect } from 'react';
function About() {
    useEffect(() => {
        document.title = "about page";
    }, []);
    return (
        <div>
            <h1>about page</h1>
        </div>
    )
}

export default About
