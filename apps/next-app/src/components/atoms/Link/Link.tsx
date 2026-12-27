import NextLink from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type LinkVariant = "accent" | "muted-underline";

export interface LinkProps extends ComponentProps<typeof NextLink> {
  variant?: LinkVariant;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<LinkVariant, string> = {
  accent:
    "inline-flex items-center gap-2 text-[18px] font-normal text-brand-green hover:text-brand-green-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-sm",
  "muted-underline":
    "text-[15px] text-text-secondary underline underline-offset-4 hover:text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-sm",
};

export function Link({
  variant = "accent",
  rightIcon,
  className = "",
  children,
  ...props
}: LinkProps) {
  return (
    <NextLink
      className={`${VARIANT_CLASSES[variant]} ${className}`.trim()}
      {...props}
    >
      <span>{children}</span>
      {rightIcon}
    </NextLink>
  );
}
