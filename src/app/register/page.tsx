'use client';

import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Link from 'next/link';

export default function RegisterPage() {
    const { register } = useAuth();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== passwordConfirm) {
            setError("Passwords don't match");
            return;
        }
        try {
            await register(username, email, password, passwordConfirm);
        } catch (err) {
            setError('Registration failed. Try again.');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-animated relative overflow-hidden flex items-center justify-center py-12">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-dots opacity-20"></div>
            <div className="absolute top-20 left-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }}></div>

            <div className="relative z-10 w-full max-w-md px-4 animate-scale-in">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    <Link href="/">
                        <span className="text-4xl font-bold gradient-text cursor-pointer" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            TaskFlow Pro
                        </span>
                    </Link>
                </div>

                {/* Register Card */}
                <div className="card-glass p-8 sm:p-10">
                    <div className="mb-8">
                        <h2 className="text-3xl font-extrabold text-black text-center" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            Create your account
                        </h2>
                        <p className="mt-2 text-center text-black">
                            Start managing your tasks like a pro
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-fade-in-up">
                                <p className="text-red-700 text-sm font-medium">{error}</p>
                            </div>
                        )}

                        <div>
                            <label htmlFor="username" className="block text-sm font-semibold text-black mb-2">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                required
                                className="input-modern text-black"
                                placeholder="johndoe"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>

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

                        <div>
                            <label htmlFor="passwordConfirm" className="block text-sm font-semibold text-black mb-2">
                                Confirm Password
                            </label>
                            <input
                                id="passwordConfirm"
                                type="password"
                                required
                                className="input-modern text-black"
                                placeholder="••••••••"
                                value={passwordConfirm}
                                onChange={(e) => setPasswordConfirm(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-primary w-full py-3 text-base font-semibold rounded-xl mt-6"
                        >
                            Create account
                        </button>

                        <div className="text-center">
                            <Link href="/login" className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors duration-200">
                                Already have an account? <span className="font-bold">Sign in</span>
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
