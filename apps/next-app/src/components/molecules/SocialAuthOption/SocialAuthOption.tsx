import { Icon, type IconName } from "@/components/atoms/Icon/Icon";

export type SocialProvider = "github" | "gmail";

export interface SocialAuthOptionProps {
  provider: SocialProvider;
  label: string;
  iconName: Extract<IconName, "github" | "google">;
  onClick?: (provider: SocialProvider) => void;
  disabled?: boolean;
}

export function SocialAuthOption({
  provider,
  label,
  iconName,
  onClick,
  disabled = false,
}: SocialAuthOptionProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onClick?.(provider)}
      className="flex flex-col items-center gap-1.5 rounded-md px-2 py-1 text-[15px] text-text-muted transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
    >
      <Icon name={iconName} size={32} />
      <span>{label}</span>
    </button>
  );
}
