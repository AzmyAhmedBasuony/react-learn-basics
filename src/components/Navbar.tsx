import React from 'react'
import { NavLink } from 'react-router-dom';
const Navbar = () => {
    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto flex items-center justify-between px-6 py-4">
                <div className="font-bold text-xl text-blue-700 tracking-wide">MyApp</div>
                <div className="flex space-x-6">
                    <NavLink
                        className={({ isActive }) =>
                            `transition-colors duration-200 px-3 py-1 rounded-md font-medium 
                            ${isActive ? "bg-blue-100 text-blue-700 shadow" : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"}`
                        }
                        to="/"
                        end
                    >
                        Home
                    </NavLink>
                    <NavLink
                        className={({ isActive }) =>
                            `transition-colors duration-200 px-3 py-1 rounded-md font-medium 
                            ${isActive ? "bg-blue-100 text-blue-700 shadow" : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"}`
                        }
                        to="/about"
                    >
                        About
                    </NavLink>
                    <NavLink
                        className={({ isActive }) =>
                            `transition-colors duration-200 px-3 py-1 rounded-md font-medium 
                            ${isActive ? "bg-blue-100 text-blue-700 shadow" : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"}`
                        }
                        to="/product"
                    >
                        Product
                    </NavLink>
                    <NavLink
                        className={({ isActive }) =>
                            `transition-colors duration-200 px-3 py-1 rounded-md font-medium 
                            ${isActive ? "bg-blue-100 text-blue-700 shadow" : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"}`
                        }
                        to="/hooks"
                    >
                        Use Effect Hook
                    </NavLink>
                    <NavLink
                        className={({ isActive }) =>
                            `transition-colors duration-200 px-3 py-1 rounded-md font-medium 
                            ${isActive ? "bg-blue-100 text-blue-700 shadow" : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"}`
                        }
                        to="/learn"
                    >
                        Learn
                    </NavLink>
                    <NavLink
                        className={({ isActive }) =>
                            `transition-colors duration-200 px-3 py-1 rounded-md font-medium 
                            ${isActive ? "bg-blue-100 text-blue-700 shadow" : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"}`
                        }
                        to="/login"
                    >
                        Login
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;