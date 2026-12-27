import Image from "next/image";

export interface AuthBannerProps {
  desktopSrc: string;
  tabletSrc: string;
  mobileSrc: string;
  alt: string;
  className?: string;
}

export function AuthBanner({
  desktopSrc,
  tabletSrc,
  mobileSrc,
  alt,
  className = "",
}: AuthBannerProps) {
  return (
    <div className={`w-full overflow-hidden rounded-lg ${className}`.trim()}>
      <Image
        src={desktopSrc}
        alt={alt}
        width={407}
        height={636}
        priority
        className="hidden lg:block w-full h-auto object-cover"
      />
      <Image
        src={tabletSrc}
        alt={alt}
        width={528}
        height={415}
        className="hidden md:block lg:hidden w-full h-auto object-cover"
      />
      <Image
        src={mobileSrc}
        alt={alt}
        width={296}
        height={360}
        className="block md:hidden w-full h-auto object-cover"
      />
    </div>
  );
}
