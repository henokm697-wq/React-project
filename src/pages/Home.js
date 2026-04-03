import React, { useEffect } from 'react'

function Home() {
    useEffect(() => {
        document.title = "home page"
    }, []);
    return (
        <div className="my-5">
            <h1>Introduction of React js</h1>
            <p>React is a JavaScript library created by Facebook.</p>
            <p>React is a tool for building UI components.</p>
        </div>
    )
}

export default Home
