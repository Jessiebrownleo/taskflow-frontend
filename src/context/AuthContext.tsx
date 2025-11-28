'use client';

import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { User, AuthResponse } from '../types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    register: (username: string, email: string, password: string, passwordConfirm: string) => Promise<void>;
    logout: () => void;
    loading: boolean;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const loadUser = async () => {
            const token = localStorage.getItem('access_token');
            if (token) {
                try {
                    const response = await api.get('/users/profile/');
                    setUser(response.data);
                } catch (error) {
                    console.error('Failed to load user', error);
                    localStorage.removeItem('access_token');
                    localStorage.removeItem('refresh_token');
                }
            }
            setLoading(false);
        };
        loadUser();
    }, []);

    const login = async (email: string, password: string) => {
        try {
            console.log('🔐 Attempting login with email:', email);
            const response = await api.post<AuthResponse>('/users/login/', { email, password });
            console.log('✅ Login response received:', response.status);

            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            console.log('💾 Tokens saved to localStorage');

            console.log('👤 Fetching user profile...');
            const userResponse = await api.get('/users/profile/');
            setUser(userResponse.data);
            console.log('✅ User profile loaded:', userResponse.data.email);

            router.push('/dashboard');
        } catch (error: any) {
            console.error('❌ Login failed:', {
                status: error.response?.status,
                data: error.response?.data,
                message: error.message
            });
            throw error;
        }
    };

    const register = async (username: string, email: string, password: string, passwordConfirm: string) => {
        try {
            console.log('📝 Attempting registration for:', email);
            await api.post('/users/register/', {
                username,
                email,
                password,
                password_confirm: passwordConfirm
            });
            console.log('✅ Registration successful, attempting auto-login...');
            // Auto login or redirect to login
            await login(email, password);
        } catch (error: any) {
            console.error('❌ Registration failed:', {
                status: error.response?.status,
                data: error.response?.data,
                message: error.message
            });
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setUser(null);
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
