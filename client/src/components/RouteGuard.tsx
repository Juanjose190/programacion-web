import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/auth.context';
import { Role } from '../types/api.types';
import type { ReactNode } from 'react';

interface RouteGuardProps {
    children: ReactNode;
    allowedRoles?: Role[];
}

export function RouteGuard({ children, allowedRoles }: RouteGuardProps) {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <>{children}</>;
}
