"use client";

import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-gray-50 px-6 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600 shadow-sm">
        <AlertCircle size={32} />
      </div>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900">Something went wrong</h1>
      <p className="mb-8 max-w-md text-gray-500">
        We encountered an unexpected error while rendering this page. Our team has been notified.
      </p>
      
      <div className="flex items-center gap-4">
        <button
          onClick={reset}
          className="rounded-lg bg-black px-6 py-3 font-medium text-white transition-colors hover:bg-gray-800"
        >
          Try Again
        </button>
        <Link 
          href="/"
          className="rounded-lg bg-white px-6 py-3 font-medium text-gray-900 border border-gray-200 transition-colors hover:bg-gray-50"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
