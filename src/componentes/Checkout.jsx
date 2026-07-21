import { useState } from "react";
import { ArrowRight, CheckCircle2, ShoppingCart } from "lucide-react";

// formateador de dinero
const moneyFormatter = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

// recibe del App: usuario, fecha seleccionada, cantidad de tickets y total
function Checkout({ user, selectedDate, ticketCount, total }) {

  // campos del formulario
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // reserva confirmada
  const [reservation, setReservation] = useState(null);

  // crea la reserva con código único y la guarda en localStorage
  function handleReserve(e) {
    e.preventDefault();
    if (!user || ticketCount === 0) return;
    const r = {
      code: "BQE-" + String(Date.now()).slice(-6),
      user: user.email,
      date: selectedDate.titulo,
      tickets: ticketCount,
      total
    };
    setReservation(r);
    localStorage.setItem("bqe-last-reservation", JSON.stringify(r));
  }

  return (
    <form className="checkout-card" onSubmit={handleReserve}>

      {/* encabezado con la fecha seleccionada */}
      <div className="checkout-head">
        <ShoppingCart size={22} />
        <div>
          <span>Resumen</span>
          <strong>{selectedDate.titulo}</strong>
        </div>
      </div>

      <label>Nombre
        <input type="text" value={name} placeholder="Tu nombre" onChange={(e) => setName(e.target.value)} />
      </label>
      <label>Email
        <input type="email" value={email} placeholder="mail@ejemplo.com" onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>Telefono
        <input type="tel" value={phone} placeholder="+54 9 ..." onChange={(e) => setPhone(e.target.value)} />
      </label>

      {/* total calculado en tiempo real */}
      <div className="checkout-total">
        <span>{ticketCount} entradas</span>
        <strong>{moneyFormatter.format(total)}</strong>
      </div>

      {/* deshabilitado si no hay sesión o no hay tickets */}
      <button className="button button-ticket" disabled={!user || ticketCount === 0} type="submit">
        Reservar <ArrowRight size={18} />
      </button>

      {/* confirmación con código de reserva */}
      {reservation && (
        <div className="reservation-ok" role="status">
          <CheckCircle2 size={18} />
          <span>Reserva {reservation.code}</span>
        </div>
      )}

    </form>
  );
}

export default Checkout;
