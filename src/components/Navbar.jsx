import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem("loggedInUser");

    const Links = [
        { name: "Home", link: "/" },
        { name: "Services", link: "/dashboard" },
        { name: "View Attendance", link: "/attendance" },
        { name: "Take Attendance", link: "/add-student" },
    ];

    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");
        navigate("/login");
    };

    return (
        <div className='shadow-md w-full fixed top-0 left-0 z-50'>
            <div className='md:flex items-center justify-between bg-purple-400 py-4 md:px-10 px-7'>
                <Link to="/">
                    <div className='font-bold text-2xl cursor-pointer flex items-center text-white'>
                        <img className='h-10' src="/images/logo.png" alt="logo" />
                        <span className="text-2xl pl-3">SAS</span>
                    </div>
                </Link>

                {/* Hamburger Menu */}
                <div onClick={() => setOpen(!open)} className='text-3xl absolute right-6 top-1 cursor-pointer md:hidden'>
                    <button>
                        <svg width="30px" height="30px" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>
                </div>

                {/* Links */}
                <ul className={`md:flex md:items-center md:pb-0 pb-12 absolute md:static bg-purple-400 md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in ${open ? 'top-20' : 'top-[-490px]'}`}>
                    {isLoggedIn && Links.map((link) => (
                        <li key={link.name} className='md:ml-8 text-lg md:my-0 my-7'>
                            <Link
                                to={link.link}
                                className='font-bold text-white p-1 hover:text-purple-800 hover:shadow-md hover:shadow-white hover:bg-white duration-500 rounded'
                                onClick={() => setOpen(false)}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}

                    {/* Logout Button */}
                    {isLoggedIn && (
                        <li className='md:ml-8 text-lg md:my-0 my-7'>
                            <button
                                onClick={() => { setOpen(false); handleLogout(); }}
                                className='font-bold text-white p-1 hover:text-purple-800 hover:shadow-md hover:shadow-white hover:bg-white duration-500 rounded'
                            >
                                Logout
                            </button>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default Navbar;
