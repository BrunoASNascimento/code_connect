import type { ReactNode } from "react";

export type HeadingTag = "h1" | "h2" | "h3" | "h4";
export type HeadingVariant = "title" | "subtitle" | "section";

export interface HeadingProps {
  as?: HeadingTag;
  variant?: HeadingVariant;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<HeadingVariant, string> = {
  title: "text-[26px] md:text-[31px] font-semibold leading-tight text-text-primary",
  subtitle: "text-[19px] md:text-[22px] font-normal leading-snug text-text-primary",
  section: "text-[20px] md:text-[24px] font-semibold leading-snug text-text-primary",
};

export function Heading({
  as: Tag = "h1",
  variant = "title",
  className = "",
  children,
}: HeadingProps) {
  return (
    <Tag className={`${VARIANT_CLASSES[variant]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
