import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  it("completa una reserva y permite realizar una nueva", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByRole("textbox", { name: "Nombre" }),
      "Ana Ruiz"
    );

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Entradas" }),
      "3"
    );

    await user.click(
      screen.getByRole("button", { name: "Reservar" })
    );

    expect(
      await screen.findByRole("heading", {
        name: "Reserva confirmada"
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Gracias, Ana Ruiz.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Entradas: 3 · Total: 54 €")
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Nueva reserva" })
    );

    expect(
      screen.getByRole("heading", {
        name: "Reserva tus entradas"
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("textbox", { name: "Nombre" })
    ).toHaveValue("");

    expect(
      screen.getByRole("combobox", { name: "Entradas" })
    ).toHaveValue("1");
  });
});