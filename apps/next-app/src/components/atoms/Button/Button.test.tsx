import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

describe("Button", () => {
  it("renders label and fires onClick when enabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Login</Button>);
    const button = screen.getByRole("button", { name: "Login" });
    expect(button).toHaveAttribute("type", "button");

    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders optional left and right icons", () => {
    render(
      <Button
        leftIcon={<span data-testid="left-icon" />}
        rightIcon={<span data-testid="right-icon" />}
      >
        Continuar
      </Button>
    );

    expect(screen.getByTestId("left-icon")).toBeInTheDocument();
    expect(screen.getByTestId("right-icon")).toBeInTheDocument();
  });

  it("disables interaction and sets aria-busy when isLoading is true", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button isLoading onClick={handleClick}>
        Enviando
      </Button>
    );

    const button = screen.getByRole("button", { name: "Enviando" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("applies fullWidth and primary variant styles", () => {
    render(
      <Button variant="primary" size="lg" fullWidth>
        Entrar
      </Button>
    );

    const button = screen.getByRole("button", { name: "Entrar" });
    expect(button).toHaveClass("w-full", "bg-brand-green");
  });
});
