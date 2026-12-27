import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Link } from "./Link";

describe("Link", () => {
  it("renders href, text, and accent variant classes", () => {
    render(
      <Link href="/register" variant="accent">
        Crie seu cadastro!
      </Link>
    );

    const link = screen.getByRole("link", { name: "Crie seu cadastro!" });
    expect(link).toHaveAttribute("href", "/register");
    expect(link).toHaveClass("text-brand-green");
  });

  it("renders muted-underline variant and optional trailing icon", () => {
    render(
      <Link
        href="/forgot-password"
        variant="muted-underline"
        rightIcon={<span data-testid="trailing-icon" />}
      >
        Esqueci a senha
      </Link>
    );

    const link = screen.getByRole("link", { name: "Esqueci a senha" });
    expect(link).toHaveAttribute("href", "/forgot-password");
    expect(link).toHaveClass("underline");
    expect(screen.getByTestId("trailing-icon")).toBeInTheDocument();
  });
});
