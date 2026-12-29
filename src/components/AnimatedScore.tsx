"use client";

import { useEffect, useRef, useState } from "react";
import { formatScore } from "@/lib/format";

export function AnimatedScore({ score }: { score: number }) {
  const [shown, setShown] = useState(score);
  const shownRef = useRef(score);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      shownRef.current = score;
      setShown(score);
      return;
    }
    const start = shownRef.current;
    const delta = score - start;
    if (delta === 0) return;
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / 280);
      const next = Math.round(start + delta * t);
      shownRef.current = next;
      setShown(next);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  return <>{formatScore(shown)}</>;
}
