import React from 'react'
import { Link } from 'react-router-dom';

const PageNotFound = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
        <div className="max-w-md w-full text-center">
            <div className="mb-8">
                <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 animate-pulse">
                    404
                </h1>
            </div>
            <div className="mb-6">
                <svg
                    className="w-48 h-48 mx-auto text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h2>
            <p className="text-gray-600 mb-2">Sorry, the page you are looking for does not exist or has been moved.</p>
            <p className="text-sm text-gray-500 mb-8">Check the URL or click below to go back home.</p>
            <div className="flex gap-4 justify-center">
                <Link
                    to="/"
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    Go Home
                </Link>
                <button
                    onClick={() => window.history.back()}
                    className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200 shadow-md hover:shadow-lg border border-blue-200"
                >
                    Go Back
                </button>
            </div>
        </div>
    </div>
);

export default PageNotFound;