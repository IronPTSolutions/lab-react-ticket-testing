import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";
import userEvent from "@testing-library/user-event";

// Añade los imports que necesites. Sustituye cada it.todo por un it con sus
// propias acciones y comprobaciones. Puedes cambiar los títulos de los tests.
describe('BookingForm', () => {
  it("muestra la reserva inicial sin avisos", () => {
    render(<BookingForm onReserve={vi.fn()} />);

    expect(
      screen.getByRole("textbox", { name: "Nombre" })
    ).toHaveValue("");

    expect(
      screen.getByRole("combobox", { name: "Entradas" })
    ).toHaveValue("1");

    expect(screen.getByText("18 €")).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Reservar" })
    ).toBeInTheDocument();

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("refleja el nombre escrito en el campo", async () => {
    const user = userEvent.setup();

    render(<BookingForm onReserve={vi.fn()} />);

    const input = screen.getByRole("textbox", {
      name: "Nombre"
    });

    await user.type(input, "Ana Ruiz");

    expect(input).toHaveValue("Ana Ruiz");
  });
  
  it("actualiza el precio al elegir tres entradas", async () => {
    const user = userEvent.setup();

    render(<BookingForm onReserve={vi.fn()} />);

    const selector = screen.getByRole("combobox", {
      name: "Entradas"
    });

    await user.selectOptions(selector, "3");

    expect(selector).toHaveValue("3");
    expect(screen.getByText("54 €")).toBeInTheDocument();
    expect(screen.queryByText("18 €")).not.toBeInTheDocument();
  });

  it("avisa y bloquea el envío si falta el nombre", async () => {
    const user = userEvent.setup();
    const onReserve = vi.fn();

    render(<BookingForm onReserve={onReserve} />);

    await user.click(
      screen.getByRole("button", { name: "Reservar" })
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Escribe tu nombre"
    );

    expect(onReserve).not.toHaveBeenCalled();
  });

  it("entrega una sola reserva con los datos correctos", async () => {
    const user = userEvent.setup();
    const onReserve = vi.fn();

    render(<BookingForm onReserve={onReserve} />);

    await user.type(
      screen.getByRole("textbox", { name: "Nombre" }),
      "  Ana Ruiz  "
    );

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Entradas" }),
      "3"
    );

    await user.click(
      screen.getByRole("button", { name: "Reservar" })
    );

    expect(onReserve).toHaveBeenCalledTimes(1);

    expect(onReserve).toHaveBeenCalledWith({
      name: "Ana Ruiz",
      tickets: 3,
      total: 54
    });
  });

  it("permite corregir el nombre y limpia el formulario tras reservar", async () => {
    const user = userEvent.setup();
    const onReserve = vi.fn();

    render(<BookingForm onReserve={onReserve} />);

    const input = screen.getByRole("textbox", {
      name: "Nombre"
    });

    const selector = screen.getByRole("combobox", {
      name: "Entradas"
    });

    const button = screen.getByRole("button", {
      name: "Reservar"
    });

    await user.selectOptions(selector, "2");
    await user.click(button);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Escribe tu nombre"
    );

    expect(onReserve).not.toHaveBeenCalled();

    await user.type(input, "Leo");
    await user.click(button);

    expect(onReserve).toHaveBeenCalledTimes(1);

    expect(onReserve).toHaveBeenCalledWith({
      name: "Leo",
      tickets: 2,
      total: 36
    });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    expect(input).toHaveValue("");
    expect(selector).toHaveValue("1");
    expect(screen.getByText("18 €")).toBeInTheDocument();
  });

  it("rechaza un nombre formado solo por espacios", async () => {
    const user = userEvent.setup();
    const onReserve = vi.fn();

    render(<BookingForm onReserve={onReserve} />);

    await user.type(
      screen.getByRole("textbox", { name: "Nombre" }),
      "   "
    );

    await user.click(
      screen.getByRole("button", { name: "Reservar" })
    );

    expect(onReserve).not.toHaveBeenCalled();

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Escribe tu nombre"
    );
  });
});
