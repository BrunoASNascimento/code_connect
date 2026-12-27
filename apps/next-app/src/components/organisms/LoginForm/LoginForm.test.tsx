import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LoginForm } from "./LoginForm";

describe("LoginForm", () => {
  it("renders all fields, options, social providers, and auth links", () => {
    render(<LoginForm />);

    expect(screen.getByRole("heading", { level: 1, name: "Login" })).toBeInTheDocument();
    expect(screen.getByText("Boas-vindas! Faça seu login.")).toBeInTheDocument();
    expect(screen.getByLabelText("Email ou usuário")).toBeInTheDocument();
    expect(screen.getByLabelText("Senha")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Lembrar-me" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Esqueci a senha" })).toHaveAttribute(
      "href",
      "/forgot-password"
    );
    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Github" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Gmail" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Crie seu cadastro!" })).toHaveAttribute(
      "href",
      "/register"
    );
  });

  it("shows validation errors on empty or short password submit and clears on change", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(<LoginForm onSubmit={handleSubmit} />);
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(screen.getByText("Informe seu email ou usuário.")).toBeInTheDocument();
    expect(screen.getByText("Informe sua senha.")).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();

    const identifierInput = screen.getByLabelText("Email ou usuário");
    const passwordInput = screen.getByLabelText("Senha");

    await user.type(identifierInput, "usuario123");
    expect(screen.queryByText("Informe seu email ou usuário.")).not.toBeInTheDocument();

    await user.type(passwordInput, "123");
    await user.click(screen.getByRole("button", { name: "Login" }));
    expect(
      screen.getByText("A senha deve ter pelo menos 6 caracteres.")
    ).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();

    await user.type(passwordInput, "456");
    expect(
      screen.queryByText("A senha deve ter pelo menos 6 caracteres.")
    ).not.toBeInTheDocument();
  });

  it("submits trimmed credentials and rememberMe value when valid", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(<LoginForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText("Email ou usuário"), "  bia@dev.io  ");
    await user.type(screen.getByLabelText("Senha"), "123456");
    await user.click(screen.getByRole("checkbox", { name: "Lembrar-me" }));
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      identifier: "bia@dev.io",
      password: "123456",
      rememberMe: true,
    });
  });

  it("triggers onSocialLogin for github and gmail buttons", async () => {
    const user = userEvent.setup();
    const handleSocialLogin = vi.fn();

    render(<LoginForm onSocialLogin={handleSocialLogin} />);

    await user.click(screen.getByRole("button", { name: "Github" }));
    await user.click(screen.getByRole("button", { name: "Gmail" }));

    expect(handleSocialLogin).toHaveBeenNthCalledWith(1, "github");
    expect(handleSocialLogin).toHaveBeenNthCalledWith(2, "gmail");
  });
});
