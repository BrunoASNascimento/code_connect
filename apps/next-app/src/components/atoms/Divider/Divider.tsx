export interface DividerProps {
  label?: string;
  className?: string;
}

export function Divider({ label, className = "" }: DividerProps) {
  if (!label) {
    return (
      <hr
        className={`w-full border-t border-text-muted/70 ${className}`.trim()}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-label={label}
      className={`flex items-center gap-4 w-full ${className}`.trim()}
    >
      <span aria-hidden="true" className="h-px flex-1 bg-text-muted/70" />
      <span className="text-[15px] text-text-muted whitespace-nowrap">
        {label}
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-text-muted/70" />
    </div>
  );
}
