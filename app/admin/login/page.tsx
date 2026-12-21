"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(() =>
    searchParams.get("error") === "unauthorized"
      ? "Your account signed in, but your email does not match ADMIN_EMAIL in .env.local."
      : null
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const supabase = createClient();
    if (!supabase) {
      // If Supabase is not configured yet in .env.local
      setErrorMsg(
        "Supabase credentials not configured in .env.local yet. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
      );
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    window.location.assign("/admin/dashboard");
  };

  return (
    <div className="min-h-screen w-full bg-[#fbfbf8] text-[#0b0b0c] flex flex-col justify-center items-center px-4 py-12">
      {/* Return link */}
      <div className="w-full max-w-md mb-8 flex justify-between items-center">
        <Link href="/" className="button">
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M13 7H1m0 0 5-5M1 7l5 5" />
          </svg>
          Back to website
        </Link>
        <span className="text-xs uppercase tracking-widest text-[#0b0b0c]/40 font-mono">
          Private CMS
        </span>
      </div>

      <div className="w-full max-w-md relative">
        <span className="dither absolute inset-0 translate-1.5 rounded-[16px]" />
        <div className="border border-[#0b0b0c]/15 bg-[#ffffff] relative overflow-hidden rounded-[16px] p-8 shadow-2xl">
          <div className="mb-6">
            <h1 className="font-['Funnel_Display',sans-serif] text-3xl font-semibold tracking-[-0.03em] text-[#0b0b0c]">
              Admin Sign In
            </h1>
            <p className="text-sm text-[#0b0b0c]/60 mt-1">
              Authenticate to manage portfolio projects and site content.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm leading-relaxed">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#0b0b0c]/70 mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-[#0b0b0c]/15 bg-[#fbfbf8] text-[#0b0b0c] text-sm focus:outline-none focus:border-[#2261e9] transition-colors"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-full bg-[#0b0b0c] text-[#fbfbf8] text-sm font-medium hover:bg-[#2261e9] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign in to Dashboard"}
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M1 7h12m0 0L8 2m5 5-5 5" />
                </svg>
              </button>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-[#0b0b0c]/10 text-xs text-[#0b0b0c]/50 text-center">
            Row-Level Security (RLS) and server session verification active.
          </div>
        </div>
      </div>
    </div>
  );
}
