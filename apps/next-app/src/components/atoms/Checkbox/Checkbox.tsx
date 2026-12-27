import { useId, type ComponentProps } from "react";
import { Icon } from "@/components/atoms/Icon/Icon";

export interface CheckboxProps extends Omit<ComponentProps<"input">, "type"> {
  label: string;
}

export function Checkbox({
  label,
  id,
  className = "",
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label
      htmlFor={inputId}
      className={`inline-flex items-center gap-2.5 cursor-pointer select-none ${className}`.trim()}
    >
      <input
        id={inputId}
        type="checkbox"
        className="peer sr-only"
        {...props}
      />
      <span
        aria-hidden="true"
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border-2 border-text-muted bg-transparent text-brand-green transition-colors peer-checked:border-text-secondary peer-checked:[&>svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-green peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface-card"
      >
        <Icon name="check" size={14} className="opacity-0 transition-opacity" />
      </span>
      <span className="text-[15px] text-text-muted">{label}</span>
    </label>
  );
}
