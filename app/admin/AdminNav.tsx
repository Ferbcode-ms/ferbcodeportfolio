"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  // Don't render navigation bar on login page
  if (pathname === "/admin/login") {
    return null;
  }

  const handleLogout = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const navItems = [
    { label: "Dashboard", href: "/admin/dashboard" },
    { label: "Projects", href: "/admin/projects" },
    { label: "Site Content", href: "/admin/content" },
    { label: "Media Library", href: "/admin/media" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#fbfbf8]/95 backdrop-blur-md border-b border-[#0b0b0c]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link
            href="/admin/dashboard"
            className="font-['Funnel_Display',sans-serif] text-xl font-bold tracking-[-0.03em] flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#2261e9]" />
            Portfolio CMS
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                item.href === "/admin/dashboard"
                  ? pathname === item.href
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#0b0b0c] text-[#fbfbf8]"
                      : "text-[#0b0b0c]/70 hover:text-[#0b0b0c] hover:bg-[#0b0b0c]/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="button !h-9 !px-3 text-xs"
          >
            View Live Site
            <svg
              className="w-3 h-3"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M3 11 11 3m0 0H4m7 0v7" />
            </svg>
          </Link>

          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-full border border-[#0b0b0c]/15 text-xs font-medium text-[#0b0b0c]/70 hover:text-[#0b0b0c] hover:bg-[#0b0b0c]/5 transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}
