import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Layouts() {
    return (
        <div className="m-5">
            <nav className="bg-blue-500   p-4 text-white">
                <ul className='flex gap-6 justify-end'>
                    <li>
                        <Link to="/" className="hover:bg-black text-white px-3 py-1">Home</Link>
                    </li>
                    <li>
                        <Link to="/profile" className="hover:bg-black text-white px-3 py-1">profile</Link>
                    </li>
                    <li>
                        <Link to="/about" className='hover:bg-black text-white px-3 py-1'>about</Link>
                    </li>
                    <li>
                        <Link to="/users" className='hover:bg-black text-white px-3 py-1'>users</Link>
                    </li>
                </ul>
            </nav>
            <div className=" flex-grow p-5">
                <Outlet />
            </div>
            <footer className='bg-gray-900 text-gray-300 text-center p-4'>
                <p>&copy;{new Date().getFullYear()} my react js layout</p>
            </footer>
        </div>
    )
}

export default Layouts
