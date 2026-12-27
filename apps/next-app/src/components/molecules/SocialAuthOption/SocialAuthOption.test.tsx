import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SocialAuthOption } from "./SocialAuthOption";

describe("SocialAuthOption", () => {
  it("renders provider label and icon and invokes onClick with provider", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    const { container } = render(
      <SocialAuthOption
        provider="github"
        label="Github"
        iconName="github"
        onClick={handleClick}
      />
    );

    const button = screen.getByRole("button", { name: "Github" });
    expect(button).toHaveAttribute("type", "button");
    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/icons/github.svg"
    );

    await user.click(button);
    expect(handleClick).toHaveBeenCalledWith("github");
  });

  it("prevents click when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <SocialAuthOption
        provider="gmail"
        label="Gmail"
        iconName="google"
        onClick={handleClick}
        disabled
      />
    );

    const button = screen.getByRole("button", { name: "Gmail" });
    expect(button).toBeDisabled();

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });
});
