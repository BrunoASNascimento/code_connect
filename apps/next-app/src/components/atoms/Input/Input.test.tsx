import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./Input";

describe("Input", () => {
  it("renders placeholder and handles user typing", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(<Input placeholder="usuario123" onChange={handleChange} />);
    const input = screen.getByPlaceholderText("usuario123");

    await user.type(input, "ana");
    expect(input).toHaveValue("ana");
    expect(handleChange).toHaveBeenCalledTimes(3);
  });

  it("sets aria-invalid and error ring when hasError is true", () => {
    render(<Input placeholder="Email" hasError />);
    const input = screen.getByPlaceholderText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveClass("ring-danger");
  });

  it("supports password type and disabled state", () => {
    render(<Input placeholder="******" type="password" disabled />);
    const input = screen.getByPlaceholderText("******");
    expect(input).toHaveAttribute("type", "password");
    expect(input).toBeDisabled();
  });
});
