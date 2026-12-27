import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  weight: ["400", "500", "600", "700"],
  variable: "--font-prompt",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodeConnect",
  description: "Conecte-se e compartilhe projetos de código na comunidade CodeConnect.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${prompt.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface-canvas text-text-primary font-sans">
        {children}
      </body>
    </html>
  );
}
