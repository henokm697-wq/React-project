import React from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
const Add_Student = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const onSubmit = async (data) => {
        try {
            const getdata = await axios.post("http://localhost:5000/Register", data)
            if (getdata.data.Status === "Success") {
                console.log(getdata.status);
                console.log(getdata.data);

                reset(); // clear the form
                navigate('/')  // go to home page
            } else {
                console.log(getdata.data.Error);

            }
        } catch (err) {

        }
    }
    return (
        <div className='min-h-screen flex items-center justify-center'>

            <form onSubmit={handleSubmit(onSubmit)} className='bg-white p-6 rounded-lg shadow-md w-full max-w-lg'>
                <label className='block text-gray-700 font-bold mb-1'>Full name</label>
                <input {...register('name')}
                    placeholder='name'
                    className='border-2 w-full p-2 mb-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-400'
                />
                <label className='block text-gray-700 font-bold mb-1'>email</label>
                <input {...register('email')}
                    placeholder='enter email'
                    className='border-2 w-full p-2 mb-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500'
                />
                <label className='block text-gray-700 font-bold mb-1'>Mobile</label>
                <input type='text' {...register('mobile')}
                    placeholder='enter password'
                    className='border-2 w-full p-2 mb-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-400'
                />

                <div className='m-2'>
                    <button type='submit' className='bg-blue-700 w-full hover:bg-blue-400 text-white px-2 py-2'>submit</button>

                </div>
            </form>

        </div>
    )
}

export default Add_Student
