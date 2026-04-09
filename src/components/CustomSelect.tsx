import { Check, ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

export type SelectOption = {
  id: string;
  label: string;
};

type CustomSelectProps = {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

export function CustomSelect({
  label,
  options,
  value,
  onChange,
  placeholder = "Choose an option",
  className = "",
}: CustomSelectProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  const activeOption = useMemo(
    () => options.find((option) => option.id === value),
    [options, value],
  );

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative ${open ? "z-[120]" : "z-auto"} ${className}`.trim()}
    >
      {label ? (
        <span className="mb-[0.55rem] block text-[0.74rem] font-extrabold uppercase tracking-[0.14em] text-[color:var(--text-faint)]">
          {label}
        </span>
      ) : null}

      <button
        type="button"
        className={`flex min-h-[3.4rem] w-full items-center justify-between gap-3 rounded-[1.25rem] border bg-white/80 px-4 py-[0.8rem] text-[color:var(--text)] transition-[border-color,box-shadow] duration-200 ${
          open
            ? "border-[rgba(191,98,44,0.4)] ring-[5px] ring-[rgba(191,98,44,0.1)]"
            : "border-[color:var(--border)]"
        }`.trim()}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="truncate whitespace-nowrap font-bold">
          {activeOption?.label ?? placeholder}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(36,22,13,0.05)] text-[color:var(--text-faint)]">
          <ChevronDown size={16} />
        </span>
      </button>

      {open ? (
        <div
          className="absolute inset-x-0 top-[calc(100%+0.55rem)] z-[130] max-h-[18rem] overflow-y-auto rounded-[1.2rem] border border-[color:var(--border)] bg-[rgba(255,250,244,0.96)] shadow-[0_22px_48px_rgba(36,22,13,0.12)]"
          role="listbox"
          aria-label={label ?? placeholder}
        >
          {options.map((option) => {
            const active = option.id === value;
            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={active}
                className={`flex w-full items-center justify-between gap-3 border-b border-[rgba(80,48,22,0.08)] bg-transparent px-4 py-[0.95rem] text-left font-bold last:border-b-0 ${
                  active
                    ? "bg-[rgba(191,98,44,0.08)] text-[color:var(--accent-dark)]"
                    : "hover:bg-[rgba(191,98,44,0.08)] hover:text-[color:var(--accent-dark)]"
                }`.trim()}
                onClick={() => {
                  onChange(option.id);
                  setOpen(false);
                }}
              >
                <span>{option.label}</span>
                {active ? <Check size={14} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
