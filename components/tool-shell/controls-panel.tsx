"use client";

type ControlsPanelProps = {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
};

export function ControlsPanel({
  title,
  icon,
  children,
}: ControlsPanelProps) {
  return (
    <aside className="absolute top-0 right-0 bottom-0 w-[336px] flex flex-col z-10">
      <div className="flex-1 min-h-0 rounded-[10px] bg-card border border-border flex flex-col overflow-hidden">
        {/* Panel header (grey) */}
        <header className="flex items-center justify-between bg-[#f9f9f9] border-b border-border px-3.5 py-4">
          <div className="flex items-center gap-2 min-w-0">
            {icon ? (
              <div className="w-[42px] h-6 flex items-center justify-center shrink-0 text-foreground">
                {icon}
              </div>
            ) : null}
            <div className="min-w-0 flex flex-col gap-[4px]">
              <div className="text-[14px] leading-none font-bold text-foreground uppercase tracking-[-0.14px] truncate">
                {title}
              </div>
              <div className="text-[11px] font-medium text-muted-foreground tracking-[-0.1px] truncate">
                by BigBrackets
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
          {children}
        </div>
      </div>
    </aside>
  );
}
