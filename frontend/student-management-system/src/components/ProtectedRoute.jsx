import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';
import { Loader2 } from 'lucide-react';

/**
 * ProtectedRoute — Guards private screens using AuthProvider.
 */
export default function ProtectedRoute({ children, allowedRoles = [] }) {
    const { isAuthenticated, user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA]">
                <Loader2 size={36} className="animate-spin text-[#1A237E]" />
            </div>
        );
    }

    // Not authenticated at all → redirect to login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // If specific roles are required, enforce them
    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
