'use client';

import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(email, password);
        } catch (err) {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-animated relative overflow-hidden flex items-center justify-center">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-dots opacity-20"></div>
            <div className="absolute top-20 left-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>

            <div className="relative z-10 w-full max-w-md px-4 animate-scale-in">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    <Link href="/">
                        <span className="text-4xl font-bold gradient-text cursor-pointer" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            TaskFlow Pro
                        </span>
                    </Link>
                </div>

                {/* Login Card */}
                <div className="card-glass p-8 sm:p-10">
                    <div className="mb-8">
                        <h2 className="text-3xl font-extrabold text-black text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            Welcome back
                        </h2>
                        <p className="mt-2 text-center text-black">
                            Sign in to continue to your dashboard
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-fade-in-up">
                                <p className="text-red-700 text-sm font-medium">{error}</p>
                            </div>
                        )}

                        <div className="space-y-5">
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-black mb-2">
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    className="input-modern text-black"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-black mb-2">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    required
                                    className="input-modern text-black"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn-primary w-full py-3 text-base font-semibold rounded-xl"
                        >
                            Sign in
                        </button>

                        <div className="text-center">
                            <Link href="/register" className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors duration-200">
                                Don't have an account? <span className="font-bold">Sign up</span>
                            </Link>
                        </div>
                    </form>
                </div>

                {/* Back to Home */}
                <div className="text-center mt-6">
                    <Link href="/" className="text-white hover:text-white font-semibold transition-all duration-200" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                        ← Back to home
                    </Link>
                </div>
            </div>
        </div>
    );
}
