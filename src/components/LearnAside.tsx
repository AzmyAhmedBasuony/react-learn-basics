import React from 'react'
import { NavLink } from 'react-router-dom';
const learnLinks = [
    { path: "/learn", label: "Quick Start" },
    { path: "/learn/thinking-in-react", label: "Thinking in React" },
];

const LearnAside = () => {
    return (
        <aside className="w-full md:w-[300px] bg-gray-50 border-r border-gray-200 p-6 shadow-sm flex flex-col">
            <div className="mb-8 flex items-center gap-3">
                <svg
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4v16m8-8H4"
                    />
                </svg>
                <h2 className="text-3xl font-black tracking-tight text-blue-800">Learn</h2>
            </div>
            <ul className="space-y-1">
                {learnLinks.map(link => (
                    <li key={link.path}>
                        <NavLink
                            to={link.path}
                            end={link.path === "/learn"}
                            className={({ isActive }) =>
                                `block px-4 py-2 rounded-lg font-semibold transition-colors
                                 ${
                                    isActive
                                    ? "bg-blue-100 text-blue-700 shadow"
                                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                                 }`
                            }
                        >
                            {link.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </aside>
    )
}
export default LearnAside;