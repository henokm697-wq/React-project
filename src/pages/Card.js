import React from 'react'
import { useEffect } from 'react';
import Myimage from "../assets/Henok.jpg";
function Card() {
    useEffect(() => {
        document.title = "profile page";
    }, []);
    return (
        <div className='max-w-sm bg-white  shadow-lg rounded-xl overflow-hidden m-5'>
            <img src={Myimage} alt="profile pictures" className="w-52 h-52 object-cover rounded-full mx-auto" />
            <div className="p-4 text-center">
                <h2 className="text-lg font-bold">Henok</h2>
                <label>Toget me : <mark className='bg-blue-700 text-white'>henokm697@gmail.com</mark></label>
            </div>
        </div>
    )
}

export default Card
