import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import React from 'react'

const LoginPage = () => {
    return (
        <>
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-blue-700 mb-8">Login</h1>
            <p className="text-gray-700 mb-4">Login to your account to continue.</p>
        
        <form>
            <div className="mb-4">
                <label htmlFor="email">Email</label>
                <InputText id="email" type="email" className="m-2 p-2 border border-gray-300 rounded-md" />
                <small className="text-red-500">Email is required</small>
                </div>
                <div className="mb-4">
                <label htmlFor="password">Password</label>
                <InputText id="password" type="password" className="m-2 p-2 border border-gray-300 rounded-md" />
                <small className="text-red-500">Password is required</small><br />
            </div>
            <Button label="Login" className="p-2 bg-blue-500 text-white rounded-md" />
                </form>
            </div>
        </>
    )
}
export default LoginPage;