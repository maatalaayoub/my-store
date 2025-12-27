"use client";

import { Suspense } from 'react';
import LandingPage from "@/components/pages/LandingPage";

export default function HomePage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0a0f1e]">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        }>
            <LandingPage />
        </Suspense>
    );
}
