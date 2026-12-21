import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen w-full bg-[#fbfbf8] text-[#0b0b0c] flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <span className="font-['Funnel_Display',sans-serif] text-7xl font-bold tracking-[-0.05em] text-[#2261e9] block">
          404
        </span>
        <h1 className="font-['Funnel_Display',sans-serif] text-2xl sm:text-3xl font-semibold tracking-[-0.03em]">
          Page not found
        </h1>
        <p className="text-[#0b0b0c]/60 text-sm leading-relaxed">
          The requested page or project could not be located.
        </p>

        <div className="pt-2">
          <Link href="/" className="button">
            Back to All Work
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M1 7h12m0 0L8 2m5 5-5 5" />
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
}
