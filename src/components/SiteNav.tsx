"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Simulator" },
  { href: "/dream-wall", label: "Dream Wall" },
  { href: "/whats-new", label: "What's New" },
  { href: "/myth-busters", label: "Claims" },
  { href: "/explore", label: "Explore" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/corrections", label: "Corrections" },
] as const;

function isActive(pathname: string, href: string): boolean {
  const path = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
  if (href === "/myth-busters") return path === "/myth-busters";
  if (href === "/dream-wall") return path === "/dream-wall";
  if (href === "/whats-new") return path === "/whats-new" || path.startsWith("/whats-new/");
  if (href === "/how-it-works") return path === "/how-it-works" || path === "/learn" || path === "/references" || path === "/about" || path === "/objections" || path === "/compare";
  if (href === "/corrections") return path === "/corrections" || path === "/changelog";
  return path === href;
}

export function SiteNav() {
  const pathname = usePathname() ?? "/";
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const current = nav.querySelector<HTMLElement>("[aria-current='page']");
    if (current) {
      const navBox = nav.getBoundingClientRect();
      const tabBox = current.getBoundingClientRect();
      const pad = 18;
      if (tabBox.left < navBox.left + pad) nav.scrollLeft -= navBox.left + pad - tabBox.left;
      else if (tabBox.right > navBox.right - pad) nav.scrollLeft += tabBox.right - (navBox.right - pad);
    }
    const sync = () => {
      const overflow = nav.scrollWidth - nav.clientWidth > 8;
      nav.dataset.overflow = overflow ? "true" : "false";
      nav.dataset.start = nav.scrollLeft <= 4 ? "true" : "false";
      nav.dataset.end = nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 4 ? "true" : "false";
    };
    sync();
    nav.addEventListener("scroll", sync, { passive: true });
    const observer = new ResizeObserver(sync);
    observer.observe(nav);
    return () => {
      nav.removeEventListener("scroll", sync);
      observer.disconnect();
    };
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
            {link.label}
          </Link>
        ))}
      </nav>
      <p className="nav-hint">Swipe sideways for more pages</p>
    </header>
  );
}
