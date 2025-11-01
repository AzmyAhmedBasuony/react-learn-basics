import React from 'react'
import { useLocation, Link } from 'react-router-dom';

interface IProps {
    statusCode?: number;
    message?: string;
}

export default function ErrorHandler({ statusCode = 500, message = "Internal Server Error" }: IProps) {
    const { pathname } = useLocation();

    // 404 Not Found Design
    if (statusCode === 404) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
                <div className="max-w-md w-full text-center">
                    {/* Animated 404 Number */}
                    <div className="mb-8">
                        <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 animate-pulse">
                            404
                        </h1>
                    </div>
                    
                    {/* Illustration */}
                    <div className="mb-6">
                        <svg 
                            className="w-64 h-64 mx-auto text-blue-400" 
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

                    {/* Message */}
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h2>
                    <p className="text-gray-600 mb-2">{message}</p>
                    <p className="text-sm text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>

                    {/* Actions */}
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
    }

    // 401 Unauthorized Design
    if (statusCode === 401) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 px-4">
                <div className="max-w-md w-full text-center">
                    {/* Lock Icon */}
                    <div className="mb-8">
                        <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-red-100 mb-6">
                            <svg 
                                className="w-16 h-16 text-red-600" 
                                fill="none" 
                                viewBox="0 0 24 24" 
                                stroke="currentColor"
                            >
                                <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth={2} 
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
                                />
                            </svg>
                        </div>
                        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                            {statusCode}
                        </h1>
                    </div>

                    {/* Message */}
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Unauthorized Access</h2>
                    <p className="text-gray-600 mb-2">{message}</p>
                    <p className="text-sm text-gray-500 mb-8">You don't have permission to access this resource.</p>

                    {/* Actions */}
                    <div className="flex gap-4 justify-center">
                        <Link
                            to="/login"
                            className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-semibold hover:from-red-700 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            Login
                        </Link>
                        <Link
                            to="/"
                            className="px-6 py-3 bg-white text-red-600 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200 shadow-md hover:shadow-lg border border-red-200"
                        >
                            Go Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // 500+ Server Error Design
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 px-4">
            <div className="max-w-md w-full text-center">
                {/* Error Icon */}
                <div className="mb-8">
                    <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-red-500/20 mb-6 animate-pulse">
                        <svg 
                            className="w-16 h-16 text-red-500" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                        >
                            <path 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth={2} 
                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                            />
                        </svg>
                    </div>
                    <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
                        {statusCode}
                    </h1>
                </div>

                {/* Message */}
                <h2 className="text-3xl font-bold text-white mb-4">Server Error</h2>
                <p className="text-gray-300 mb-2">{message}</p>
                <p className="text-sm text-gray-400 mb-8">Something went wrong on our end. Please try again later.</p>

                {/* Technical Details */}
                <div className="mb-6 p-4 bg-gray-800 rounded-lg text-left">
                    <p className="text-xs text-gray-400 mb-2 font-mono">Path: {pathname}</p>
                    <p className="text-xs text-gray-400 font-mono">Status: {statusCode}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => window.location.reload()}
                        className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                        Retry
                    </button>
                    <Link
                        to="/"
                        className="px-6 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600 transition-all duration-200 shadow-md hover:shadow-lg border border-gray-600"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
