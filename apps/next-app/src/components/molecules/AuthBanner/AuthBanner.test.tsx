import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuthBanner } from "./AuthBanner";

describe("AuthBanner", () => {
  it("renders responsive desktop, tablet, and mobile banner images with alt text", () => {
    render(
      <AuthBanner
        desktopSrc="/images/auth/login-desktop.png"
        tabletSrc="/images/auth/login-tablet.png"
        mobileSrc="/images/auth/login-mobile.png"
        alt="Ilustração CodeConnect"
      />
    );

    const images = screen.getAllByRole("img", {
      name: "Ilustração CodeConnect",
    });
    expect(images).toHaveLength(3);
    expect(images.map((img) => img.getAttribute("src"))).toEqual([
      "/images/auth/login-desktop.png",
      "/images/auth/login-tablet.png",
      "/images/auth/login-mobile.png",
    ]);
  });
});
