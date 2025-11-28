'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function PayPalSuccessPage() {
    useEffect(() => {
        console.log('✅ PayPal payment successful');
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
                <div className="mb-6">
                    <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">PayPal Payment Successful!</h1>
                <p className="text-gray-600 mb-8">
                    🎉 Your PayPal subscription has been activated. You now have access to all Pro features!
                </p>

                <div className="space-y-3">
                    <Link
                        href="/dashboard"
                        className="block w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                    >
                        Go to Dashboard
                    </Link>
                    <Link
                        href="/pricing"
                        className="block w-full text-indigo-600 hover:text-indigo-700 text-sm"
                    >
                        View Subscription Details
                    </Link>
                </div>
            </div>
        </div>
    );
}
