import React from 'react'
import { useLocation } from 'react-router-dom';
const QuickStart = () => {
    const location = useLocation()
    console.log(location);
    return (
        <>
        <div>Quick Start {location.state?.data?.name}</div>
        <div>Quick Start {location.state?.data?.email}</div>
        <div>Quick Start {location.state?.data?.role}</div>
        </>
    )
}
export default QuickStart;