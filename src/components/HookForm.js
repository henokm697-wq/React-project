import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
const HookForm = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    //const [users, setUser] = useState([]);
    const onSubmit = async (data) => {
        // console.log(data);
        //setUser((olddata) => [...olddata, data]);
        const res = await axios.post("http://localhost:5000/signup", data);
        if (res.data.message) {

            //Go to login page
            navigate('/');
        } else {
            alert(res.data.eror);

        }

    };
    return (
        <div className=' min-h-screen flex items-center justify-center'>
            <form onSubmit={handleSubmit(onSubmit)} className='bg-white p-6 rounded-lg shadow-md w-full max-w-lg'>
                <label className='block text-gray-700 font-bold mb-1'>Full name</label>
                <input {...register('name', {
                    required: 'name filed must fill out ',
                    pattern: {
                        value: /^[A-Za-z]+$/i,
                        message: "only letters are allowed"
                    }
                })}
                    placeholder='name'
                    className='border-2 w-full p-2 mb-3 rounded focus:outline-none focus:ring-8 focus:ring-blue-400'
                />
                {errors.name && <p className='text-red-700'>{errors.name.message}</p>}
                <label className='block text-gray-700 font-bold mb-1'>email</label>
                <input {...register('email', {
                    required: 'email is required ',
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Invalid Email format"
                    }
                })}
                    placeholder='enter email'
                    className='border-2 w-full p-2 mb-3 rounded focus:outline-none focus:ring-8 focus:ring-blue-400'
                />
                {errors.email && <p className='text-red-700'>{errors.email.message}</p>}
                <label className='block text-gray-700 font-bold mb-1'>password</label>
                <input type='password' {...register('password', {
                    required: 'password is required ',
                    pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/,
                        message: "password must include upercase,lowercase,number,and special cahracter"
                    }
                })}
                    placeholder='enter password'
                    className='border-2 w-full p-2 mb-3 rounded focus:outline-none focus:ring-8 focus:ring-blue-400'
                />
                {errors.password && <p className='text-red-700'>{errors.password.message}</p>}

                <div className='m-2'>
                    <button type='submit' className='bg-blue-700 w-full hover:bg-blue-400 text-white px-2 py-2'>submit</button>

                </div>
                <p>already account?<Link to='/' className='bg-blue-700 text-white px-2 '>login</Link></p>
            </form>

        </div >
    )
}

export default HookForm
