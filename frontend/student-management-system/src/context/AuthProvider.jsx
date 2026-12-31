import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Hydrate state from localStorage on load
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('userRole');
        const userId = localStorage.getItem('userId');

        if (token && role && userId) {
            setUser({ token, role, userId });
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        localStorage.setItem('token', userData.token);
        localStorage.setItem('userRole', userData.role);
        localStorage.setItem('userId', userData.targetId);
        setUser({
            token: userData.token,
            role: userData.role,
            userId: userData.targetId
        });

        if (userData.role === 'Student') {
            navigate('/student/dashboard');
        } else if (userData.role === 'Faculty') {
            navigate('/faculty/dashboard');
        } else {
            navigate('/admin/dashboard');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userId');
        setUser(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
