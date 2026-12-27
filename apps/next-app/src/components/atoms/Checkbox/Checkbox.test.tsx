import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("toggles uncontrolled checked state on label click and space key", async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Lembrar-me" />);

    const checkbox = screen.getByRole("checkbox", { name: "Lembrar-me" });
    expect(checkbox).not.toBeChecked();

    await user.click(screen.getByText("Lembrar-me"));
    expect(checkbox).toBeChecked();

    checkbox.focus();
    await user.keyboard(" ");
    expect(checkbox).not.toBeChecked();
  });

  it("supports controlled checked state and explicit id", async () => {
    const user = userEvent.setup();

    function Controlled() {
      const [checked, setChecked] = useState(true);
      return (
        <Checkbox
          id="remember-me"
          label="Lembrar-me"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
      );
    }

    render(<Controlled />);
    const checkbox = screen.getByRole("checkbox", { name: "Lembrar-me" });
    expect(checkbox).toHaveAttribute("id", "remember-me");
    expect(checkbox).toBeChecked();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });
});
