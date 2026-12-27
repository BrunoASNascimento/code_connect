import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { FormField } from "./FormField";

describe("FormField", () => {
  it("associates label with input and accepts typing", async () => {
    const user = userEvent.setup();
    render(
      <FormField
        id="email"
        label="Email ou usuário"
        placeholder="usuario123"
      />
    );

    const input = screen.getByLabelText("Email ou usuário");
    expect(input).toHaveAttribute("id", "email");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await user.type(input, "bia@codeconnect.dev");
    expect(input).toHaveValue("bia@codeconnect.dev");
  });

  it("displays error alert wired via aria-describedby and sets aria-invalid", () => {
    render(
      <FormField
        id="password"
        label="Senha"
        type="password"
        error="Informe sua senha."
      />
    );

    const input = screen.getByLabelText("Senha");
    const alert = screen.getByRole("alert");

    expect(alert).toHaveTextContent("Informe sua senha.");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", alert.id);
  });
});
