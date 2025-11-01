import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar';
import LearnAside from '../components/LearnAside';
const LearnLayout = () => {
    const location = useLocation()
    console.log(location);
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <div className="flex flex-1">
                <LearnAside />
                <main className="w-full md:w-3/4 p-6 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
export default LearnLayout;