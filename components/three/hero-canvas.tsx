"use client";

import dynamic from "next/dynamic";

/**
 * Client-side wrapper so the Three.js bundle is code-split and never
 * touches the server render. A static glow stands in while it loads.
 */
const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
      <div className="size-72 rounded-full bg-jade/20 blur-3xl md:size-96" />
    </div>
  ),
});

export function HeroCanvas() {
  return <HeroScene />;
}
