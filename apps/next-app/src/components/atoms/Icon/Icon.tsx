import Image from "next/image";

export type IconName =
  | "arrow-right"
  | "check"
  | "github"
  | "google"
  | "assignment";

export interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  label?: string;
}

const ASSET_ICONS: Record<
  "github" | "google" | "assignment",
  { src: string; width: number; height: number }
> = {
  github: { src: "/icons/github.svg", width: 33, height: 32 },
  google: { src: "/icons/google.svg", width: 28, height: 28 },
  assignment: { src: "/icons/assignment.svg", width: 18, height: 21 },
};

export function Icon({ name, size, className = "", label }: IconProps) {
  const isDecorative = !label;

  if (name === "arrow-right") {
    const dimension = size ?? 18;
    return (
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden={isDecorative ? true : undefined}
        role={isDecorative ? undefined : "img"}
        aria-label={label}
      >
        <path
          d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "check") {
    const dimension = size ?? 14;
    return (
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden={isDecorative ? true : undefined}
        role={isDecorative ? undefined : "img"}
        aria-label={label}
      >
        <path
          d="M3.333 8.333 6.333 11.333 12.667 4.667"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  const asset = ASSET_ICONS[name];
  const width = size ?? asset.width;
  const height = size
    ? Math.round((asset.height / asset.width) * size)
    : asset.height;

  return (
    <Image
      src={asset.src}
      alt={label ?? ""}
      width={width}
      height={height}
      className={className}
      aria-hidden={isDecorative ? true : undefined}
    />
  );
}
