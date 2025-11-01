import { createBrowserRouter, createRoutesFromElements, Navigate, Outlet, Route, RouteObject } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AboutUsPage from "../pages/AboutUsPage";
import ProductPage from "../pages/ProductPage";
import Hooks from "../pages/Hooks";
import React from "react";
import MainLayout from "../layouts/main";
import QuickStart from "../pages/learn";
import LearnLayout from "../layouts/learn";
import ThinkingInReact from "../pages/learn/ThinkingInReact";
import LoginPage from "../pages/auth/Login";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import ErrorHandler from "../components/errors/ErrorHandler";
import PageNotFound from "../pages/auth/PageNotFound";
const IsLoggedIn = false;
const userData = {
    name: "John Doe",
    email: "john.doe@example.com",
    role: "admin",
}
// root layout routes
const routes: RouteObject[] = [
    {
        path: '/',
        element: <MainLayout />
      ,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'about',
                element: <AboutUsPage />,
            },
            {
                path: 'product',
                element: <ProtectedRoute isAllowed={IsLoggedIn} 
                redirectPath="/login" children={<ProductPage />}
                 data={userData} />,
                 errorElement: <ErrorHandler statusCode={401} message="Unauthorized" />,
            },
            {
                path: 'hooks',
                element: <Hooks />,
                loader: () => {
                    if (!IsLoggedIn) {
                        throw new Response("Unauthorized", { status: 401 });
                    }
                    return null;
                },
                errorElement: <ErrorHandler statusCode={401} message="Unauthorized" />,
            },
            {
                path: 'login',
                element: <LoginPage />,
            },
        ],
    },
    {
        path: 'learn',
        element: <ProtectedRoute isAllowed={IsLoggedIn}

            redirectPath="/login" children={<LearnLayout />}
            data={userData}
        />,

        errorElement: <ErrorHandler statusCode={401} message="Unauthorized" />,


        children: [
            {
                index: true,
                element: <QuickStart />,
            },
            {
                path: 'thinking-in-react',
                element: <ThinkingInReact />,
            },
        ],
    },
    {
        path: '*',
        element: <PageNotFound />,
    }
]
const router = createBrowserRouter(routes);
export default router;

// const router = createBrowserRouter(
//     createRoutesFromElements(
//         <>
//             <Route path='/' element={
//                 <MainLayout />
//             } >
//                 <Route index element={<HomePage />} />
//                 <Route path='about' element={<AboutUsPage />} />
//                 <Route path='product' element={<ProductPage />} />
//                 <Route path='hooks' element={<Hooks />} />
//             </Route>
//         </>
//     )
// )
// export default router;