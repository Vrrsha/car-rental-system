import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [token, setToken] = useState(localStorage.getItem('token')); 
    const [ , setuserId] = useState(localStorage.getItem('userId'));
    const [, setStartDate] = useState(localStorage.getItem('startDate'));
    const [, setEndDate] = useState(localStorage.getItem('endDate'));

    useEffect(() => {
        const handleStorageChange = () => {
            setToken(localStorage.getItem('token')); 
            setuserId(localStorage.getItem('userId'));
            setStartDate(localStorage.getItem('startDate'));
            setEndDate(localStorage.getItem('endDate'));
            
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    return (
        <nav className="bg-gray-800 p-4 flex justify-between items-center fixed top-0 left-0 right-0 z-50 shadow-lg">
            <div className="flex items-center">
                <Link to="/" className="text-white mx-2">Home</Link>
                {token && (
                    <Link to="/profile" className="text-white mx-2">Profile</Link>
                )}
            </div>
            <div className="flex items-center">
                {!token ? (
                    <>
                    <Link to="/search" className="text-white mx-2">Cars</Link>
                        <Link to="/login" className="text-white mx-2">Login</Link>
                        <Link to="/signup" className="text-white mx-2">Signup</Link>
                    </>
                ) : (
                    <>
                    <Link to="/myBookings" className="text-white mx-2">My Bookings</Link>

                    <Link to="/search" className="text-white mx-2">Cars</Link>

                    <Link
                        to="/"
                        className="text-white mx-2"
                        onClick={() => {
                            localStorage.removeItem('token');
                            localStorage.removeItem('userId');
                            localStorage.removeItem('startDate');
                            localStorage.removeItem('endDate');
                            setToken(null); 
                            setuserId(null);
                            setStartDate(null);
                            setEndDate(null);
                        }}
                    >
                        Logout
                    </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
