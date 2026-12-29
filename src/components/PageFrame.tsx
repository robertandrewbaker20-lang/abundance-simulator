import type { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";
import { DISCLOSURE, DISCLOSURE_SHORT } from "@/model/config";

export function PageFrame({
  title,
  lede,
  children,
}: {
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <div className="app content-app">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <header className="page-hero">
        <picture>
          <source media="(max-width: 720px)" srcSet="/city/city-abundance-768.webp" />
          <img src="/city/city-abundance.webp" alt="" />
        </picture>
        <div className="page-hero-copy">
          <h1>{title}</h1>
          <p>{lede}</p>
        </div>
      </header>
      <main id="main" className="content-main">
        {children}
      </main>
      <footer className="badge-bar">
        <p className="disclosure-full">{DISCLOSURE}</p>
        <p className="disclosure-short">{DISCLOSURE_SHORT}</p>
      </footer>
    </div>
  );
}
