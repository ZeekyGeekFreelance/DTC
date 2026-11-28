import type { ReactElement } from "react";

export type PartKind = "mechanism" | "leg" | "cornerLeg" | "spring" | "tool" | "spool" | "zip" | "frame" | "trim";

const KIND: Record<string, PartKind> = {
  recliners: "mechanism",
  "recliner-accessories": "mechanism",
  "chairs-frames": "frame",
  "fancy-legs": "leg",
  "sofa-legs": "cornerLeg",
  accessories: "trim",
  "fancy-items": "trim",
  "springs-staples": "spring",
  tools: "tool",
  "elastic-fabric": "spool",
  threads: "spool",
  "zip-runners": "zip",
};

export const kindFor = (categoryId: string): PartKind => KIND[categoryId] ?? "mechanism";

const SHAPES: Record<PartKind, ReactElement> = {
  mechanism: (
    <>
      <path d="M10 46 L26 20 L50 34" />
      <path d="M26 20 L40 52" />
      <path d="M10 52 H56" />
      <circle cx="10" cy="46" r="3" />
      <circle cx="26" cy="20" r="3" />
      <circle cx="50" cy="34" r="3" />
    </>
  ),
  leg: (
    <>
      <path d="M18 12 H46" />
      <path d="M24 12 L28 54 H36 L40 12" />
      <path d="M24 56 H40" />
      <circle cx="23" cy="12" r="1.5" />
      <circle cx="41" cy="12" r="1.5" />
    </>
  ),
  cornerLeg: (
    <>
      <path d="M14 14 H50 V22 H22 V50 H14 Z" />
      <path d="M22 22 L46 46" />
      <circle cx="20" cy="18" r="1.5" />
      <circle cx="44" cy="18" r="1.5" />
      <circle cx="18" cy="44" r="1.5" />
    </>
  ),
  spring: (
    <>
      <path d="M14 10 L50 18 L14 26 L50 34 L14 42 L50 50" />
      <path d="M10 10 H18 M46 50 H54" />
    </>
  ),
  tool: (
    <>
      {/* Pneumatic upholstery stapler silhouette */}
      <path d="M10 22 H46 L52 30 H24 L20 48 H12 L15 30 H10 Z" />
      <path d="M24 30 H44 V36 H23" />
      <path d="M12 48 H22" />
    </>
  ),
  spool: (
    <>
      <rect x="18" y="14" width="28" height="36" rx="3" />
      <path d="M14 14 H50 M14 50 H50" />
      <path d="M22 24 H42 M22 32 H42 M22 40 H42" />
    </>
  ),
  zip: (
    <>
      <path d="M32 6 V58" />
      <path d="M24 12 H40 M24 20 H40 M24 28 H40" />
      <rect x="25" y="38" width="14" height="18" rx="4" />
    </>
  ),
  frame: (
    <>
      <rect x="10" y="24" width="44" height="24" rx="3" />
      <path d="M10 24 V12 H54 V24" />
      <path d="M16 48 V57 M48 48 V57" />
    </>
  ),
  trim: (
    <>
      {/* Upholstery decorative button & piping */}
      <circle cx="32" cy="32" r="18" />
      <circle cx="32" cy="32" r="11" />
      <circle cx="28" cy="28" r="1.6" />
      <circle cx="36" cy="28" r="1.6" />
      <circle cx="28" cy="36" r="1.6" />
      <circle cx="36" cy="36" r="1.6" />
    </>
  ),
};

export function PartIcon({ kind, className = "" }: { kind: PartKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`ico ${className}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {SHAPES[kind]}
    </svg>
  );
}
