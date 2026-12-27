import type { ComponentProps } from "react";

export interface InputProps extends ComponentProps<"input"> {
  hasError?: boolean;
}

export function Input({
  hasError = false,
  className = "",
  ...props
}: InputProps) {
  return (
    <input
      aria-invalid={hasError ? true : props["aria-invalid"]}
      className={`w-full rounded-[4px] bg-surface-input px-4 py-2.5 text-[15px] text-text-on-input placeholder:text-text-on-input/75 transition-shadow focus:outline-none focus:ring-2 ${hasError ? "ring-2 ring-danger focus:ring-danger" : "focus:ring-brand-green"} disabled:opacity-60 disabled:cursor-not-allowed ${className}`.trim()}
      {...props}
    />
  );
}
