"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Checkbox } from "@/components/atoms/Checkbox/Checkbox";
import { Divider } from "@/components/atoms/Divider/Divider";
import { Heading } from "@/components/atoms/Heading/Heading";
import { Icon } from "@/components/atoms/Icon/Icon";
import { Link } from "@/components/atoms/Link/Link";
import { AuthRedirectPrompt } from "@/components/molecules/AuthRedirectPrompt/AuthRedirectPrompt";
import { FormField } from "@/components/molecules/FormField/FormField";
import {
  SocialAuthOption,
  type SocialProvider,
} from "@/components/molecules/SocialAuthOption/SocialAuthOption";

export type { SocialProvider };

export interface LoginFormValues {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginFormProps {
  onSubmit?: (values: LoginFormValues) => void | Promise<void>;
  onSocialLogin?: (provider: SocialProvider) => void;
  forgotPasswordHref?: string;
  registerHref?: string;
}

interface LoginFormErrors {
  identifier?: string;
  password?: string;
}

function validateLogin(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {};

  if (!values.identifier.trim()) {
    errors.identifier = "Informe seu email ou usuário.";
  }

  if (!values.password) {
    errors.password = "Informe sua senha.";
  } else if (values.password.length < 6) {
    errors.password = "A senha deve ter pelo menos 6 caracteres.";
  }

  return errors;
}

export function LoginForm({
  onSubmit,
  onSocialLogin,
  forgotPasswordHref = "/forgot-password",
  registerHref = "/register",
}: LoginFormProps) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedIdentifier = identifier.trim();
    const validationErrors = validateLogin({
      identifier: trimmedIdentifier,
      password,
      rememberMe,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      await onSubmit?.({
        identifier: trimmedIdentifier,
        password,
        rememberMe,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full">
      <Heading as="h1" variant="title">
        Login
      </Heading>
      <p className="mt-3 text-[19px] md:text-[22px] font-normal leading-snug text-text-primary">
        Boas-vindas! Faça seu login.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
        <FormField
          id="login-identifier"
          name="identifier"
          label="Email ou usuário"
          type="text"
          autoComplete="username"
          placeholder="usuario123"
          value={identifier}
          onChange={(event) => {
            setIdentifier(event.target.value);
            if (errors.identifier) {
              setErrors((prev) => ({ ...prev, identifier: undefined }));
            }
          }}
          error={errors.identifier}
        />

        <div>
          <FormField
            id="login-password"
            name="password"
            label="Senha"
            type="password"
            autoComplete="current-password"
            placeholder="******"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            error={errors.password}
          />

          <div className="mt-3 flex items-center justify-between gap-4">
            <Checkbox
              id="login-remember-me"
              name="rememberMe"
              label="Lembrar-me"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <Link href={forgotPasswordHref} variant="muted-underline">
              Esqueci a senha
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isSubmitting}
          rightIcon={<Icon name="arrow-right" size={18} />}
          className="mt-3"
        >
          Login
        </Button>
      </form>

      <div className="mt-8">
        <Divider label="ou entre com outras contas" />
        <div className="mt-4 flex items-center justify-center gap-6">
          <SocialAuthOption
            provider="github"
            label="Github"
            iconName="github"
            onClick={onSocialLogin}
          />
          <SocialAuthOption
            provider="gmail"
            label="Gmail"
            iconName="google"
            onClick={onSocialLogin}
          />
        </div>
      </div>

      <div className="mt-8">
        <AuthRedirectPrompt
          promptText="Ainda não tem conta?"
          linkText="Crie seu cadastro!"
          href={registerHref}
          iconName="assignment"
        />
      </div>
    </div>
  );
}
