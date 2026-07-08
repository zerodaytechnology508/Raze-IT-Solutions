"use client";

import { useMemo } from "react";

/**
 * Decorative dotted world map. Landmass is approximated with a coarse dot
 * matrix (enough to read as "the world" at a glance) plus pulsing pins on
 * client regions. Pure SVG — zero image weight.
 */

// Coarse landmass mask on a 36x18 grid (1 = land). Hand-tuned approximation.
const GRID = [
  "000000000000000000000000000000000000",
  "000011110000000000111111111111000000",
  "001111111100000011111111111111110000",
  "011111111000000111111111111111111000",
  "001111110000000011111111111111111100",
  "000111100000000001111111111111110000",
  "000011110000000000111111111111000000",
  "000001111000000000011111111100000000",
  "000000111100000000011111110000000000",
  "000000011110000000111111000000000000",
  "000000001111000000111110000000000000",
  "000000011111100000011110000001100000",
  "000000011111000000011100000011110000",
  "000000001110000000001000000011111000",
  "000000000110000000000000000001110000",
  "000000000010000000000000000000100000",
  "000000000000000000000000000000000000",
  "000000000000000000000000000000000000",
];

const PINS = [
  { x: 8.2, y: 4.6, label: "North America" },
  { x: 16.4, y: 3.4, label: "United Kingdom" },
  { x: 20.6, y: 6.4, label: "UAE" },
  { x: 22.8, y: 5.8, label: "Pakistan" },
  { x: 30.4, y: 12.6, label: "Australia" },
];

export function WorldMap() {
  const dots = useMemo(() => {
    const result: { x: number; y: number }[] = [];
    GRID.forEach((row, y) => {
      row.split("").forEach((cell, x) => {
        if (cell === "1") result.push({ x, y });
      });
    });
    return result;
  }, []);

  return (
    <div className="relative" aria-label="Map showing regions we serve: North America, United Kingdom, UAE, Pakistan and Australia" role="img">
      <svg viewBox="0 0 36 18" className="w-full">
        {dots.map((dot, i) => (
          <circle
            key={i}
            cx={dot.x + 0.5}
            cy={dot.y + 0.5}
            r={0.16}
            fill="#A4CDB6"
            opacity={0.28}
          />
        ))}
        {PINS.map((pin) => (
          <g key={pin.label}>
            <circle cx={pin.x} cy={pin.y} r={0.55} fill="#44D68A" opacity={0.18}>
              <animate attributeName="r" values="0.35;0.9;0.35" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.35;0;0.35" dur="2.6s" repeatCount="indefinite" />
            </circle>
            <circle cx={pin.x} cy={pin.y} r={0.24} fill="#44D68A" />
          </g>
        ))}
        {/* Connection arcs from Pakistan hub */}
        {PINS.filter((p) => p.label !== "Pakistan").map((pin) => (
          <path
            key={pin.label}
            d={`M 22.8 5.8 Q ${(22.8 + pin.x) / 2} ${Math.min(5.8, pin.y) - 2.4} ${pin.x} ${pin.y}`}
            fill="none"
            stroke="#1B9C68"
            strokeWidth={0.07}
            strokeDasharray="0.28 0.2"
            opacity={0.55}
          />
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-1.5">
        {PINS.map((pin) => (
          <span key={pin.label} className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-sage/80">
            <span className="size-1.5 rounded-full bg-mint" aria-hidden />
            {pin.label}
          </span>
        ))}
      </div>
    </div>
  );
}
