import { useState } from 'react';
import BookingForm from './BookingForm';

export default function App() {
  const [pending, setPending] = useState(false);
  const [reservation, setReservation] = useState(null);

  function reserve(booking) {
    setPending(true);
    // Simulamos la espera sin conectarnos a una API.
    setTimeout(() => {
      setReservation(booking);
      setPending(false);
    }, 250);
  }

  return (
    <main>
      <header><b>✳ ritmo</b> <span>Conciertos / Madrid</span></header>
      <article>
        <section className="poster">
          <div className="record" aria-hidden="true" />
          <p>En directo · Sala Sur</p>
          <h1>Órbita<br />Solar</h1>
          <p>14 MAY · 21:00 h</p>
          <p>Entrada general · 18 €</p>
        </section>
        <section className="panel">
          {pending ? <p>Reservando…</p> : reservation ? (
            <div>
              <h2>Reserva confirmada</h2>
              <p>Gracias, {reservation.name}.</p>
              <p>Entradas: {reservation.tickets} · Total: {reservation.total} €</p>
              <button onClick={() => setReservation(null)}>Nueva reserva</button>
            </div>
          ) : (
            <BookingForm onReserve={reserve} />
          )}
        </section>
      </article>
      <footer>Simulación de clase · Sin pagos ni reservas reales</footer>
    </main>
  );
}
