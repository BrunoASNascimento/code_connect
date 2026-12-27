import type { ComponentProps } from "react";

export type LabelProps = ComponentProps<"label">;

export function Label({ className = "", children, ...props }: LabelProps) {
  return (
    <label
      className={`block text-base md:text-[18px] font-normal text-text-primary mb-2 ${className}`.trim()}
      {...props}
    >
      {children}
    </label>
  );
}
