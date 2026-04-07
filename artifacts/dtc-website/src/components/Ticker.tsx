const items = [
  "Sofa Hardware Specialists Since Decades",
  "Recliner Mechanisms & Accessories",
  "Century Foam Dealers",
  "Fancy Legs — 5\" to 7\" Range",
  "Zig Zag Spring Manufacturer",
  "Pocket Spring Stockist",
  "C Hog Ring Manufacturer",
  "Madura Coats | Vardhman A&E Threads",
  "All Nylon Tkt 10, 20, 30, 40 Full Range Colors",
  "VV Puram & Ullal Main Road — Bengaluru",
];

export function Ticker() {
  return (
    <div className="bg-gold/5 border-b border-[hsl(43,74%,60%,0.15)] py-2.5 overflow-hidden">
      <div className="ticker flex gap-16 items-center">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex-shrink-0 flex items-center gap-4 text-[10px] font-sans tracking-[0.2em] uppercase text-[hsl(36,20%,55%)]">
            <span className="w-1 h-1 rounded-full bg-gold inline-block" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
