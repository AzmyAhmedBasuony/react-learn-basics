import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'
const MainLayout = () => {
    return (
            <>
                <Navbar />
                <main className="container mx-auto px-4 py-8">
                    <Outlet />
                </main>
            </>
    )
}
export default MainLayout;