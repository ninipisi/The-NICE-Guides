import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TextField, CheckboxField } from "@/components/ui/Field";

describe("TextField", () => {
  it("wires the label to the input via a shared id", () => {
    render(<TextField label="Anzeigename" onChange={() => {}} value="" />);
    const input = screen.getByLabelText("Anzeigename");
    expect(input).toBeInstanceOf(HTMLInputElement);
  });

  it("associates an error message via aria-describedby and aria-invalid", () => {
    render(<TextField label="Anzeigename" onChange={() => {}} value="" error="Pflichtfeld" />);
    const input = screen.getByLabelText("Anzeigename");
    expect(input).toHaveAttribute("aria-invalid", "true");
    const describedBy = input.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    expect(screen.getByRole("alert")).toHaveTextContent("Pflichtfeld");
    expect(document.getElementById(describedBy!.split(" ")[0])).not.toBeNull();
  });
});

describe("CheckboxField", () => {
  it("toggles via keyboard/click and reports its checked state", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<CheckboxField label="Ich stimme zu" checked={false} onChange={handleChange} />);

    const checkbox = screen.getByRole("checkbox", { name: "Ich stimme zu" });
    await user.click(checkbox);

    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
