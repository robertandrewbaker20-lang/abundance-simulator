"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Simulator" },
  { href: "/myth-busters", label: "Myth-Busters" },
  { href: "/learn", label: "Learn" },
  { href: "/explore", label: "Explore" },
  { href: "/references", label: "References" },
] as const;

function isActive(pathname: string, href: string): boolean {
  const path = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
  return path === href;
}

export function SiteNav() {
  const pathname = usePathname() ?? "/";
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    navRef.current?.querySelector<HTMLElement>("[aria-current='page']")?.scrollIntoView({
      inline: "nearest",
      block: "nearest",
    });
  }, [pathname]);
  return (
    <header className="topbar">
      <p className="brand">
        <Link href="/">Abundance Simulator</Link>
      </p>
      <nav ref={navRef} className="site-nav" aria-label="Pages">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} aria-current={isActive(pathname, link.href) ? "page" : undefined}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
