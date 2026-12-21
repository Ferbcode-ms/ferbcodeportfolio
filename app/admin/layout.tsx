import { Suspense } from "react";
import AdminNav from "./AdminNav";

export const metadata = {
  title: "Admin CMS - Portfolio",
  description: "Private Content Management System for portfolio",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fbfbf8] text-[#0b0b0c] flex flex-col font-sans">
      <Suspense fallback={<div className="h-16 border-b border-[#0b0b0c]/10" />}>
        <AdminNav />
      </Suspense>
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<div className="py-12 text-sm text-[#0b0b0c]/50">Loading...</div>}>
          {children}
        </Suspense>
      </div>
    </div>
  );
}
