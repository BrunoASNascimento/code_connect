import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Heading } from "./Heading";

describe("Heading", () => {
  it("renders h1 title by default", () => {
    render(<Heading>Login</Heading>);
    expect(screen.getByRole("heading", { level: 1, name: "Login" })).toBeInTheDocument();
  });

  it("renders requested semantic heading tag and variant", () => {
    render(
      <Heading as="h2" variant="subtitle">
        Boas-vindas!
      </Heading>
    );
    expect(
      screen.getByRole("heading", { level: 2, name: "Boas-vindas!" })
    ).toBeInTheDocument();
  });
});
