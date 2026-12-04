"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";

export function AppNavigation() {
  const path = usePathname();
  const { data: session } = useSession();
  const role = session?.user?.role;
  const accountHref = role === "WORKER" ? "/worker/dashboard" : role ? "/hirer" : "/signin";
  const links = [
    { href: "/", label: "Home" },
    { href: "/jobs", label: "Find jobs" },
    { href: role === "HIRER" ? "/post" : "/workers", label: role === "HIRER" ? "Post a job" : "For workers" },
    { href: accountHref, label: session?.user ? "Dashboard" : "Sign in" },
    { href: "/get-app", label: "Get the app" },
  ];

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  return (
    <nav className="marketplace-navigation" aria-label="Marketplace navigation">
      {links.map(({ href, label }) => {
        const active = href === "/" ? path === href : path === href || path.startsWith(href + "/");
        return <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
      })}
    </nav>
  );
}
