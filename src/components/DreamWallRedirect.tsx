"use client";

import { useEffect } from "react";

const DREAM_HASHES = new Set(["dream", "dream-wall", "the-dream-wall"]);

export function DreamWallRedirect() {
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "").toLowerCase();
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (DREAM_HASHES.has(hash) || tab === "dream") {
      window.location.replace("/dream-wall");
    }
  }, []);
  return null;
}
