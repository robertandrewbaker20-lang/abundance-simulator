import type { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";
import { DISCLOSURE, DISCLOSURE_SHORT } from "@/model/config";

const SCENES = {
  abundance: "city-abundance",
  present: "city-present",
  dystopia: "city-dystopia",
} as const;

export function PageFrame({
  title,
  lede,
  children,
  scene = "abundance",
  wide = false,
  tone = "reading",
}: {
  title: string;
  lede: string;
  children: ReactNode;
  scene?: keyof typeof SCENES;
  wide?: boolean;
  tone?: "reading" | "dream";
}) {
  const image = SCENES[scene];
  return (
    <div
      className={tone === "dream" ? "app content-app dream-app" : "app content-app"}
      data-scene={scene}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <header className="page-hero">
        <picture>
          <source media="(max-width: 720px)" srcSet={`/city/${image}-768.webp`} />
          <img src={`/city/${image}.webp`} alt="" />
        </picture>
        <div className={wide ? "page-hero-copy wide" : "page-hero-copy"}>
          <h1>{title}</h1>
          <p>{lede}</p>
        </div>
      </header>
      <main id="main" className={wide ? "content-main wide" : "content-main"}>
        {children}
      </main>
      <footer className="badge-bar">
        <p className="disclosure-full">{DISCLOSURE}</p>
        <p className="disclosure-short">{DISCLOSURE_SHORT}</p>
      </footer>
    </div>
  );
}
