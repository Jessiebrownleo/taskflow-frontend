'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import api from '../../../utils/api';
import Link from 'next/link';

interface Subscription {
    plan: {
        name: string;
        slug: string;
        price: string;
    };
    status: string;
    start_date: string;
    end_date: string | null;
    stripe_subscription_id?: string;
    paypal_subscription_id?: string;
}

export default function ManageSubscriptionPage() {
    const { user } = useAuth();
    const [subscription, setSubscription] = useState<Subscription | null>(null);
    const [loading, setLoading] = useState(true);
    const [cancelling, setCancelling] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchSubscription();
    }, []);

    const fetchSubscription = async () => {
        try {
            const response = await api.get('/subscriptions/me/');
            setSubscription(response.data);
        } catch (error) {
            console.error('Failed to fetch subscription:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async () => {
        if (!confirm('Are you sure you want to cancel your subscription? You will lose access to Pro features at the end of your billing period.')) {
            return;
        }

        setCancelling(true);
        try {
            await api.post('/subscriptions/cancel/');
            setMessage('Subscription canceled successfully.');
            fetchSubscription(); // Refresh details
        } catch (error) {
            console.error('Cancellation failed:', error);
            setMessage('Failed to cancel subscription. Please try again or contact support.');
        } finally {
            setCancelling(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-3xl mx-auto px-4">
                <div className="mb-8 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-900">Manage Subscription</h1>
                    <Link href="/dashboard" className="text-indigo-600 hover:text-indigo-700">
                        Back to Dashboard
                    </Link>
                </div>

                {message && (
                    <div className={`mb-6 p-4 rounded-md ${message.includes('failed') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                        {message}
                    </div>
                )}

                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                    <div className="px-4 py-5 sm:px-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Subscription Details
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            Current plan and billing information.
                        </p>
                    </div>
                    <div className="border-t border-gray-200">
                        <dl>
                            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">Current Plan</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    {subscription?.plan?.name || 'Free Plan'}
                                </dd>
                            </div>
                            <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">Status</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                        ${subscription?.status === 'active' ? 'bg-green-100 text-green-800' :
                                            subscription?.status === 'canceled' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-gray-100 text-gray-800'}`}>
                                        {subscription?.status ? subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1) : 'Inactive'}
                                    </span>
                                </dd>
                            </div>
                            {subscription?.start_date && (
                                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                    <dt className="text-sm font-medium text-gray-500">Start Date</dt>
                                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                        {new Date(subscription.start_date).toLocaleDateString()}
                                    </dd>
                                </div>
                            )}
                            {subscription?.end_date && (
                                <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                    <dt className="text-sm font-medium text-gray-500">End Date</dt>
                                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                        {new Date(subscription.end_date).toLocaleDateString()}
                                    </dd>
                                </div>
                            )}
                            <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">Actions</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                                    {subscription?.status === 'active' ? (
                                        <button
                                            onClick={handleCancel}
                                            disabled={cancelling}
                                            className="text-red-600 hover:text-red-900 font-medium disabled:opacity-50"
                                        >
                                            {cancelling ? 'Cancelling...' : 'Cancel Subscription'}
                                        </button>
                                    ) : (
                                        <Link href="/pricing" className="text-indigo-600 hover:text-indigo-900 font-medium">
                                            Upgrade Plan
                                        </Link>
                                    )}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>
        </div>
    );
}
