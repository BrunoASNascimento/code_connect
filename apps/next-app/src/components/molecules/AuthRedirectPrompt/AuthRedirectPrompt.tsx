import { Icon, type IconName } from "@/components/atoms/Icon/Icon";
import { Link } from "@/components/atoms/Link/Link";

export interface AuthRedirectPromptProps {
  promptText: string;
  linkText: string;
  href: string;
  iconName?: IconName;
}

export function AuthRedirectPrompt({
  promptText,
  linkText,
  href,
  iconName,
}: AuthRedirectPromptProps) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <p className="text-[15px] text-text-muted">{promptText}</p>
      <Link
        href={href}
        variant="accent"
        rightIcon={iconName ? <Icon name={iconName} /> : undefined}
      >
        {linkText}
      </Link>
    </div>
  );
}
