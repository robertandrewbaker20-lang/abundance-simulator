"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Simulator", short: "Sim" },
  { href: "/dream-wall", label: "Dream Wall", short: "Dreams" },
  { href: "/whats-new", label: "What's New", short: "New" },
  { href: "/myth-busters", label: "Claims", short: "Claims" },
  { href: "/explore", label: "Explore", short: "Explore" },
  { href: "/how-it-works", label: "How It Works", short: "How" },
] as const;

function isActive(pathname: string, href: string): boolean {
  const path = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
  if (href === "/myth-busters") return path === "/myth-busters";
  if (href === "/dream-wall") return path === "/dream-wall";
  if (href === "/whats-new") return path === "/whats-new" || path.startsWith("/whats-new/");
  if (href === "/how-it-works") return path === "/how-it-works" || path === "/learn" || path === "/references" || path === "/about" || path === "/objections" || path === "/compare";
  return path === href;
}

export function SiteNav() {
  const pathname = usePathname() ?? "/";
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    navRef.current?.querySelector<HTMLElement>("[aria-current='page']")?.scrollIntoView({
      inline: "nearest",
      block: "nearest",
    });
  }, [pathname]);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const sync = () => document.documentElement.style.setProperty("--nav-h", `${header.offsetHeight}px`);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  return (
    <header className="topbar" ref={headerRef}>
      <p className="brand">
        <Link href="/">Abundance Simulator</Link>
      </p>
      <nav ref={navRef} className="site-nav" aria-label="Pages">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={link.href === "/dream-wall" ? "nav-dream" : undefined}
            aria-current={isActive(pathname, link.href) ? "page" : undefined}
          >
            <span className="nav-label">{link.label}</span>
            <span className="nav-short" aria-hidden="true">
              {link.short}
            </span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
