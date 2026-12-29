import { useState } from 'react';

export default function BookingForm({ onReserve }) {
  const [name, setName] = useState('');
  const [tickets, setTickets] = useState(1);
  const [error, setError] = useState('');
  const total = tickets * 18;

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Escribe tu nombre");
      return;
    }

    onReserve({ name: name.trim(), tickets, total });

    setName("");
    setTickets(1);
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Reserva tus entradas</h2>
      <label htmlFor="name">Nombre</label>
      <input id="name" autoComplete="name" placeholder="Tu nombre"
        value={name} onChange={event => setName(event.target.value)} />
      {error && <p role="alert">{error}</p>}

      <label htmlFor="tickets">Entradas</label>
      <select id="tickets" value={tickets}
        onChange={event => setTickets(Number(event.target.value))}>
        {[1, 2, 3, 4].map(count => (
          <option key={count} value={count}>{count}</option>
        ))}
      </select>

      <p className="total">Total <strong>{total} €</strong></p>
      <button type="submit">Reservar</button>
    </form>
  );
}
