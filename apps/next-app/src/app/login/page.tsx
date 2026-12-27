import type { Metadata } from "next";
import { AuthBanner } from "@/components/molecules/AuthBanner/AuthBanner";
import { LoginForm } from "@/components/organisms/LoginForm/LoginForm";
import { AuthTemplate } from "@/components/templates/AuthTemplate/AuthTemplate";

export const metadata: Metadata = {
  title: "Login | CodeConnect",
  description: "Faça seu login no CodeConnect.",
};

export default function LoginPage() {
  return (
    <AuthTemplate
      banner={
        <AuthBanner
          desktopSrc="/images/auth/login-desktop.png"
          tabletSrc="/images/auth/login-tablet.png"
          mobileSrc="/images/auth/login-mobile.png"
          alt="Pessoa desenvolvedora sorrindo usando um notebook em frente a conexões digitais verdes da CodeConnect"
        />
      }
    >
      <LoginForm />
    </AuthTemplate>
  );
}
