"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

type SectionProps = {
  title: string;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Control shown in the title row, left of the arrow. */
  action?: React.ReactNode;
  children: React.ReactNode;
};

export function Section({ title, defaultOpen = true, open: controlledOpen, onOpenChange, action, children }: SectionProps) {
  const [localOpen, setOpen] = useState(defaultOpen);
  const open = controlledOpen ?? localOpen;
  return (
    <div className="relative bg-card">
      <button
        type="button"
        onClick={() => { setOpen(!open); onOpenChange?.(!open); }}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3.5 py-[18px] bg-card border-b border-border hover:bg-accent/40 transition-colors"
      >
        <span className="text-[14px] font-semibold text-foreground tracking-[-0.14px]">
          {title}
        </span>
        {open ? (
          <ChevronDown className="w-[16px] h-[16px] text-foreground" strokeWidth={1.75} />
        ) : (
          <ChevronRight className="w-[16px] h-[16px] text-foreground" strokeWidth={1.75} />
        )}
      </button>
      {/* Sibling of the toggle, not a child: buttons cannot be nested. */}
      {action ? (
        <div className="absolute top-0 right-[42px] h-[57px] flex items-center">{action}</div>
      ) : null}
      {open ? (
        <div className="px-[7px] py-3.5 flex flex-col gap-[6px] border-b border-border">{children}</div>
      ) : null}
    </div>
  );
}
