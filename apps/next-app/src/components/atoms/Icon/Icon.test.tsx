import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "./Icon";

describe("Icon", () => {
  it("renders decorative inline icons with aria-hidden", () => {
    const { container } = render(<Icon name="arrow-right" />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("renders accessible label on inline icons when provided", () => {
    render(<Icon name="check" label="Confirmado" />);
    expect(screen.getByRole("img", { name: "Confirmado" })).toBeInTheDocument();
  });

  it("renders asset icons from public/icons with empty alt when decorative", () => {
    const { container } = render(<Icon name="github" />);
    const img = container.querySelector("img");
    expect(img).toHaveAttribute("src", "/icons/github.svg");
    expect(img).toHaveAttribute("alt", "");
    expect(img).toHaveAttribute("aria-hidden", "true");
  });

  it("renders accessible alt text on asset icons when label is provided", () => {
    render(<Icon name="google" label="Google" />);
    const img = screen.getByRole("img", { name: "Google" });
    expect(img).toHaveAttribute("src", "/icons/google.svg");
  });

  it("renders assignment asset icon", () => {
    const { container } = render(<Icon name="assignment" />);
    const img = container.querySelector("img");
    expect(img).toHaveAttribute("src", "/icons/assignment.svg");
  });
});
