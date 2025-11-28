'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { useRouter } from 'next/navigation';

interface Plan {
    id: number;
    name: string;
    slug: string;
    price: string;
}

export default function PricingPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [plans, setPlans] = useState<Plan[]>([]);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        try {
            const res = await api.get('/subscriptions/plans/');
            setPlans(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubscribe = async (planSlug: string, provider: 'stripe' | 'paypal') => {
        if (!user) {
            router.push('/login');
            return;
        }

        setProcessing(true);
        try {
            if (provider === 'stripe') {
                const res = await api.post('/subscriptions/stripe/checkout/', {
                    plan_slug: planSlug
                });

                if (res.data.url) {
                    window.location.href = res.data.url;
                } else {
                    throw new Error('No checkout URL returned from Stripe');
                }
            } else if (provider === 'paypal') {
                const res = await api.post('/subscriptions/paypal/checkout/', {
                    plan_slug: planSlug
                });

                if (res.data.approvalUrl) {
                    window.location.href = res.data.approvalUrl;
                } else {
                    throw new Error('No approval URL returned from PayPal');
                }
            }
        } catch (err: any) {
            console.error('Subscription failed', err);
            const errorMessage = err.response?.data?.error || 'Subscription failed. Please try again.';
            alert(errorMessage);
            setProcessing(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-gradient-animated flex items-center justify-center">
            <div className="card-glass p-8 animate-pulse">
                <div className="text-xl font-semibold text-gray-700">Loading...</div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-animated relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-dots opacity-20"></div>
            <div className="absolute top-20 left-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '3s' }}></div>

            <div className="relative z-10 py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16 animate-fade-in-up">
                        <h2
                            className="text-5xl sm:text-6xl font-extrabold text-white drop-shadow-lg mb-6"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        >
                            Simple, transparent pricing
                        </h2>
                        <p className="text-xl sm:text-2xl text-white font-semibold max-w-2xl mx-auto" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5), 0 0 40px rgba(0,0,0,0.3)' }}>
                            Choose the plan that fits your needs. Upgrade or downgrade anytime.
                        </p>
                    </div>

                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {/* Basic Plan */}
                        <div className="card-glass animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                    Basic
                                </h3>
                                <p className="text-gray-600 mb-6">For personal use and testing.</p>
                                <div className="mb-8">
                                    <span className="text-6xl font-extrabold text-gray-900">$0</span>
                                    <span className="text-xl text-gray-500 ml-2">/month</span>
                                </div>
                                <button
                                    disabled
                                    className="w-full bg-gray-100 border-2 border-gray-200 rounded-xl py-4 text-base font-semibold text-gray-400 cursor-not-allowed transition-all duration-300"
                                >
                                    Current Plan
                                </button>
                            </div>
                            <div className="border-t border-gray-200 p-8">
                                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-6">What's included</h4>
                                <ul className="space-y-4">
                                    <li className="flex items-center space-x-3">
                                        <span className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </span>
                                        <span className="text-gray-700">Up to 5 tasks</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </span>
                                        <span className="text-gray-700">1 Project</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <span className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </span>
                                        <span className="text-gray-700">Basic support</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Pro Plan */}
                        {plans.filter(p => p.slug === 'pro').map(plan => (
                            <div key={plan.id} className="card-glass relative animate-fade-in-up border-2 border-indigo-300" style={{ animationDelay: '0.2s' }}>
                                {/* Popular Badge */}
                                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-gradient-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse-glow">
                                        MOST POPULAR
                                    </span>
                                </div>

                                <div className="p-8 pt-10">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                        {plan.name}
                                    </h3>
                                    <p className="text-gray-600 mb-6">For power users who need more.</p>
                                    <div className="mb-8">
                                        <span className="text-6xl font-extrabold gradient-text">${plan.price}</span>
                                        <span className="text-xl text-gray-500 ml-2">/month</span>
                                    </div>
                                    {user?.is_pro ? (
                                        <button
                                            disabled
                                            className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-xl py-4 text-base font-semibold cursor-not-allowed shadow-lg"
                                        >
                                            ✓ Active Subscription
                                        </button>
                                    ) : (
                                        <div className="space-y-3">
                                            <button
                                                onClick={() => handleSubscribe(plan.slug, 'stripe')}
                                                disabled={processing}
                                                className="w-full btn-primary rounded-xl py-4 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {processing ? 'Processing...' : '💳 Pay with Stripe'}
                                            </button>
                                            <button
                                                onClick={() => handleSubscribe(plan.slug, 'paypal')}
                                                disabled={processing}
                                                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl py-4 text-base font-semibold hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {processing ? 'Processing...' : 'Pay with PayPal'}
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="border-t border-gray-200 p-8">
                                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-6">Everything in Basic, plus</h4>
                                    <ul className="space-y-4">
                                        <li className="flex items-center space-x-3">
                                            <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </span>
                                            <span className="text-gray-700 font-medium">Unlimited tasks</span>
                                        </li>
                                        <li className="flex items-center space-x-3">
                                            <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </span>
                                            <span className="text-gray-700 font-medium">Unlimited Projects</span>
                                        </li>
                                        <li className="flex items-center space-x-3">
                                            <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </span>
                                            <span className="text-gray-700 font-medium">Due Dates & Labels</span>
                                        </li>
                                        <li className="flex items-center space-x-3">
                                            <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </span>
                                            <span className="text-gray-700 font-medium">Priority support</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Back to Home */}
                    <div className="text-center mt-12">
                        <button
                            onClick={() => router.push('/')}
                            className="glass px-8 py-3 rounded-xl text-gray-800 font-semibold hover:scale-105 transition-all duration-300 inline-block"
                        >
                            ← Back to Home
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
