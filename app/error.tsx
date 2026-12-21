"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected runtime error for diagnostics
    console.error("Runtime error caught by boundary:", error);
  }, [error]);

  return (
    <main className="min-h-screen w-full bg-[#fbfbf8] text-[#0b0b0c] flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <span className="inline-block w-3 h-3 rounded-full bg-[#e11d48]" />
        <h1 className="font-['Funnel_Display',sans-serif] text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
          Something went wrong
        </h1>
        <p className="text-[#0b0b0c]/60 text-sm leading-relaxed">
          An unexpected error occurred while rendering this page. You can try recovering the session.
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="admin-btn-primary"
          >
            Try Again
          </button>
          <Link href="/" className="admin-btn-secondary">
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
