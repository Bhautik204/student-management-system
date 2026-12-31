import { useState } from 'react';
import { useAuth } from '../context/AuthProvider';
import apiClient from '../api/axiosConfig';

/**
 * UniversityPortalLoginScreen - Production Version
 * Synchronized with Stitch Design & AuthProvider
 */
export default function Login() {
    const [role, setRole] = useState('Student');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleLogin = async (e) => {
        if (e) e.preventDefault();
        setError('');

        if (!username || !password) {
            setError('Username and password are required.');
            return;
        }

        try {
            setLoading(true);
            const response = await apiClient.post('/auth/login', {
                username,
                password,
                role,
            });
            login(response.data);
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                err.friendlyMessage ||
                'Unable to connect to the server. Please try again.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen w-full flex-row overflow-hidden font-display">
            {/* Left Side: Image & Welcome (Visible on LG up) */}
            <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-end p-12 overflow-hidden bg-slate-900">
                {/* Background Image */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAwzMuUM30w-jDXFaO3mmnMyZYGrwnsq-zQzeocXNU87M9AktRrQf_fS7993tnyLYW8bT-qtsT82rLMiOaVAPORQ3pdCCIQBtzQ_IltlCSqe2gFs6FBH3wbOW6bDszcl6nJsZsV2pVBJwYfQa3nRLxBIwboIFXcZXOHFujYYy0j2L8xhGOgzpxBTRDHxKwBfHJ4r5YAWXCLAG6QeBDFaJB0Zfmux5QQwh8uNHni3OKgJ_1aZqgM6tXOy53S-fNjNTE7qRJMx-U7bik')" }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#1A237E]/90 to-slate-900/40" />

                {/* Content */}
                <div className="relative z-20 max-w-lg text-white">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex items-center justify-center rounded-lg bg-white/20 p-2 backdrop-blur-sm">
                            <span className="material-symbols-outlined text-white text-[32px]">school</span>
                        </div>
                        <h2 className="text-2xl font-bold tracking-tight !text-white">EduCore</h2>
                    </div>
                    <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight lg:text-5xl !text-white">
                        Empowering Your <br /> Academic Journey
                    </h1>
                    <p className="text-lg font-light !text-white/90 leading-relaxed">
                        Access your student dashboard, manage courses, view grades, and connect with campus resources all in one place.
                    </p>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="flex flex-1 flex-col justify-center bg-white px-6 py-12 sm:px-12 lg:w-1/2 xl:px-24">
                <div className="mx-auto w-full max-w-md">
                    {/* Mobile Header (Visible only on small screens) */}
                    <div className="mb-10 flex flex-col items-center lg:hidden">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <span className="material-symbols-outlined text-primary text-[28px]">school</span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">EduCore</h2>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Welcome Back</h2>
                        <p className="mt-2 text-sm text-slate-600">Please enter your details to sign in.</p>
                    </div>

                    <form className="flex flex-col gap-5" onSubmit={handleLogin}>
                        {/* User Role Selection */}
                        <div className="grid grid-cols-3 gap-3">
                            {['Student', 'Faculty', 'Admin'].map((r) => (
                                <label key={r} className="relative cursor-pointer">
                                    <input
                                        type="radio"
                                        name="role"
                                        className="peer sr-only"
                                        checked={role === r}
                                        onChange={() => setRole(r)}
                                    />
                                    <div className="flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-sm font-bold text-slate-600 transition-all hover:bg-slate-50 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:peer-checked:border-primary dark:peer-checked:text-primary">
                                        {r}
                                    </div>
                                </label>
                            ))}
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600 animate-shake">
                                {error}
                            </div>
                        )}

                        {/* Username Input */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold leading-none text-slate-700" htmlFor="username">Username</label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">person</span>
                                </div>
                                <input
                                    className="block w-full rounded-lg border border-slate-300 bg-white px-10 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary outline-none transition-all shadow-sm"
                                    id="username"
                                    placeholder="Enter your ID or username"
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-bold leading-none text-slate-700" htmlFor="password">Password</label>
                                <a className="text-sm font-bold text-primary hover:text-primary/80 hover:underline transition-colors" href="#">Forgot password?</a>
                            </div>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                                    <span className="material-symbols-outlined text-[20px]">lock</span>
                                </div>
                                <input
                                    className="block w-full rounded-lg border border-slate-300 bg-white px-10 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary outline-none transition-all shadow-sm"
                                    id="password"
                                    placeholder="••••••••"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center space-x-2">
                            <input
                                className="h-4 w-4 rounded border-slate-300 bg-white text-primary focus:ring-primary transition-all cursor-pointer"
                                id="remember"
                                type="checkbox"
                            />
                            <label className="text-sm font-medium text-slate-600 cursor-pointer" htmlFor="remember">Remember me for 30 days</label>
                        </div>

                        {/* Submit Button */}
                        <button
                            className="mt-2 flex w-full items-center justify-center rounded-[4px] bg-primary py-3 px-4 text-sm font-bold text-white shadow-sm transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </span>
                            ) : 'Sign In'}
                        </button>

                        {/* Alternative Sign In */}
                        <div className="relative mt-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white dark:bg-slate-900 px-2 text-slate-500 dark:text-slate-400">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            <button className="flex items-center justify-center gap-2 rounded-[4px] border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition-colors" type="button">
                                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"></path>
                                </svg>
                                <span>Google</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 rounded-[4px] border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition-colors" type="button">
                                <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
                                </svg>
                                <span>SSO</span>
                            </button>
                        </div>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
                        Not registered yet?
                        <a className="font-medium text-primary hover:underline ml-1" href="#">Apply for admission</a>
                    </p>

                    <div className="mt-8 flex justify-center gap-6 text-xs text-slate-400">
                        <a className="hover:text-slate-600 dark:hover:text-slate-200" href="#">Help Center</a>
                        <a className="hover:text-slate-600 dark:hover:text-slate-200" href="#">Privacy Policy</a>
                        <a className="hover:text-slate-600 dark:hover:text-slate-200" href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
