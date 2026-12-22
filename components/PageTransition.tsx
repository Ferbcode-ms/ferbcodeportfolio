"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [transitionId, setTransitionId] = useState(0);

  if (pathname !== prevPathname) {
    const isAdminTransition =
      pathname.startsWith("/admin") || prevPathname.startsWith("/admin");
    setPrevPathname(pathname);
    if (!isAdminTransition) {
      setTransitionId((id) => id + 1);
    }
  }

  if (transitionId === 0) return null;

  return (
    <div
      key={transitionId}
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) {
          setTransitionId(0);
        }
      }}
      className="page-transition fixed inset-0 z-[90] pointer-events-none bg-[#0b0b0c]"
    >
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#2261e9]" />
    </div>
  );
}

