import React from 'react'
import { Navigate, useLocation } from 'react-router-dom';
// ** condition - redirect path - childeren

interface IProps {
    isAllowed: boolean;
    redirectPath: string;
    children: React.ReactNode;
    data?: unknown;
}
export default function ProtectedRoute({ isAllowed, redirectPath, children, data }: IProps) {
    const location = useLocation();
    
    // replace & state
    if (!isAllowed) return <Navigate to={redirectPath} state={{ data }} replace />;
    
    // If allowed but state is not set, update location with state
    if (data && location.state === null) {
        return <Navigate to={location.pathname} state={{ data }} replace />;
    }
    
    return <>{children}</>;
}
