import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuthRedirectPrompt } from "./AuthRedirectPrompt";

describe("AuthRedirectPrompt", () => {
  it("renders prompt copy, link destination, and optional icon", () => {
    const { container } = render(
      <AuthRedirectPrompt
        promptText="Ainda não tem conta?"
        linkText="Crie seu cadastro!"
        href="/register"
        iconName="assignment"
      />
    );

    expect(screen.getByText("Ainda não tem conta?")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Crie seu cadastro!" })
    ).toHaveAttribute("href", "/register");
    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/icons/assignment.svg"
    );
  });

  it("renders without icon when iconName is omitted", () => {
    const { container } = render(
      <AuthRedirectPrompt
        promptText="Já possui conta?"
        linkText="Faça login"
        href="/login"
      />
    );

    expect(container.querySelector("img")).not.toBeInTheDocument();
  });
});
