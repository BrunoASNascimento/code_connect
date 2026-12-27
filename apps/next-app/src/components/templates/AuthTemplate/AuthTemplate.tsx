import Image from "next/image";
import type { ReactNode } from "react";

export interface AuthTemplateProps {
  banner: ReactNode;
  children: ReactNode;
}

export function AuthTemplate({ banner, children }: AuthTemplateProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-surface-canvas flex items-center justify-center md:px-6 md:py-10 lg:py-14">
      <Image
        src="/images/brand/symbol.svg"
        alt=""
        width={407}
        height={486}
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -top-6 left-4 lg:left-16 w-[320px] lg:w-[407px] h-auto"
      />
      <Image
        src="/images/brand/symbol.svg"
        alt=""
        width={407}
        height={486}
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -bottom-10 right-4 lg:right-16 w-[320px] lg:w-[407px] h-auto"
      />

      <main className="relative z-10 w-full min-h-screen md:min-h-0 bg-surface-card border-0 md:rounded-[32px] px-6 py-8 sm:px-10 md:max-w-[624px] md:px-12 md:py-12 lg:max-w-[996px] lg:px-14 lg:py-14 flex flex-col justify-center lg:grid lg:grid-cols-[407px_1fr] lg:items-center lg:gap-14">
        <div className="w-full flex justify-center mb-8 lg:mb-0">{banner}</div>
        <div className="w-full">{children}</div>
      </main>
    </div>
  );
}
