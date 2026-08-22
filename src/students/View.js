import React from 'react'
import { useParams } from 'react-router-dom'

const View = () => {
    const { studentid } = useParams();
    return (
        <div>
            view  single student
            <h1>Student id:{studentid}</h1>
        </div>
    )
}

export default View
