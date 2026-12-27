import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuthTemplate } from "./AuthTemplate";

describe("AuthTemplate", () => {
  it("renders banner and children inside the main landmark", () => {
    render(
      <AuthTemplate banner={<div data-testid="auth-banner">Banner</div>}>
        <div data-testid="auth-content">Form Content</div>
      </AuthTemplate>
    );

    const main = screen.getByRole("main");
    expect(within(main).getByTestId("auth-banner")).toHaveTextContent("Banner");
    expect(within(main).getByTestId("auth-content")).toHaveTextContent(
      "Form Content"
    );
  });

  it("renders decorative background symbols hidden from assistive technology", () => {
    const { container } = render(
      <AuthTemplate banner={<div>Banner</div>}>
        <div>Content</div>
      </AuthTemplate>
    );

    const decorativeImages = container.querySelectorAll(
      'img[src="/images/brand/symbol.svg"]'
    );
    expect(decorativeImages).toHaveLength(2);
    decorativeImages.forEach((img) => {
      expect(img).toHaveAttribute("aria-hidden", "true");
      expect(img).toHaveAttribute("alt", "");
    });
  });
});
