
import React, { useState } from 'react';
import './App.css'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import ProductPage from './pages/ProductPage';
import Hooks from './pages/Hooks';
import { RouterProvider } from 'react-router-dom';
import router from './routes';
export type Page = 'home' | 'about' | 'product' | 'UseEffectHook';
function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}
export default App;