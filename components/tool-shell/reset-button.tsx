"use client";

import { RotateCcw } from "lucide-react";

/** Restores a tool's defaults. Pass as the `action` of the Preset Section. */
export function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1.5 shrink-0 text-foreground hover:opacity-70 transition-opacity"
    >
      <RotateCcw className="w-[16px] h-[16px]" strokeWidth={1.75} />
      <span className="text-[14px] font-medium tracking-[-0.14px]">Reset</span>
    </button>
  );
}
