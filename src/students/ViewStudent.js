import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios';
const ViewStudent = () => {
    const [students, setStudent] = useState("");

    const getstudents = async () => {
        try {
            const getdata = await axios.get('http://localhost:5000/students')
            if (getdata.status === 200) {
                setStudent(getdata.data);


            } else {
                console.log(getdata.Error);

            }
        } catch (err) {
            console.log(err);

        }
    }

    useEffect(() => {
        getstudents();

    }, [])
    const DeleteHandle = async (id, name) => {
        const confirmdelete = window.confirm(`Are you sure you want to delete ${name}?`);
        if (!confirmdelete) {
            return;
        }
        try {
            await axios.delete(`http://localhost:5000/deletestudents/${id}`);
            getstudents();


        } catch (err) {
            console.log(err);

        }

    }
    return (
        <div className='p-4  justify-center items-center min-h-screen'>
            <div className='mb-3'>
                <Link to="/student/create" className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Add_Student +</Link>

            </div>


            <table className='w-full border border-black border-collapse'>
                <thead>
                    <tr>
                        <th className='border  border-black p-2'>ID</th>
                        <th className='border border-black  p-2'>Name</th>
                        <th className='border border-black  p-2'>E-mail</th>
                        <th className='border border-black  p-2' >Mobile</th>
                        <th className='border border-black  p-2' >operation</th>


                    </tr>
                </thead>
                <tbody>
                    {
                        students && students.map((student) => (
                            <tr key={student.id}>
                                <td className='border  border-black p-2'>{student.id}</td>
                                <td className='border  border-black p-2'>{student.name}</td>
                                <td className='border  border-black p-2'>{student.email}</td>
                                <td className='border  border-black p-2'>{student.mobile}</td>
                                <Link to={`/Students/view/${student.id}`} className='bg-blue-500 text-white px-3 m-2'>view</Link>
                                <Link to={`/Students/edit/${student.id}`} className='bg-green-500 text-white px-3 m-2'>edit</Link>

                                <button onClick={() => DeleteHandle(student.id, student.name)} className='bg-red-700 text-white px-3 m-2'>Delete</button>


                            </tr>
                        ))
                    }


                </tbody>
            </table>
        </div >
    )
}

export default ViewStudent
