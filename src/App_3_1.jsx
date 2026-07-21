import { useState } from "react";
import { ArrowRight, CalendarDays, Clock, Instagram, LogOut, MapPin, Minus, Plus, Ticket, Users } from "lucide-react";
import FlyerCarousel from "./componentes/FlyerCarousel.jsx";
import Checkout from "./componentes/Checkout.jsx";
import { currentUser, logout } from "./auth";
import data from "./data/bqe2027.json";
import "./styles/index.css";

const event = data.evento;
const organizer = data.organizador;
const dateFmt = new Intl.DateTimeFormat("es-AR", { weekday: "short", day: "2-digit", month: "short" });
const moneyFmt = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

function formatDate(d) { return dateFmt.format(new Date(d + "T12:00:00")); }
function formatShort(d) { return new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short" }).format(new Date(d + "T12:00:00")); }
function countDays(a, b) { return Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000) + 1; }

function App() {

  const [selectedDateId, setSelectedDateId] = useState(data.fechas[0].id);
  const [quantities, setQuantities] = useState({ general: 0, vip: 0, temporada: 0 });
  const [user, setUser] = useState(currentUser());

  const selectedDate = data.fechas.find(d => d.id === selectedDateId);
  const ticketCount = quantities.general + quantities.vip + quantities.temporada;

  let total = 0;
  for (const t of data.tickets) total += t.precio * quantities[t.id];

  function sumar(id) { setQuantities({ ...quantities, [id]: quantities[id] + 1 }); }
  function restar(id) { if (quantities[id] > 0) setQuantities({ ...quantities, [id]: quantities[id] - 1 }); }
  function handleLogout() { logout(); setUser(null); }

  return (
    <div className="app-shell">

      {/* topbar */}
      <header className="topbar">
        <a className="brand-mark" href="#inicio"><span>bQe</span><small>2027</small></a>
        <nav className="desktop-nav">
          <a href="#agenda">Agenda</a>
          <a href="#tickets">Entradas</a>
          <a href="#organizador">Organizador</a>
        </nav>
        <div className="topbar-user">
          {user && <span>{user.name}</span>}
          {user
            ? <button className="logout-button" onClick={handleLogout} type="button"><LogOut size={17} /> Salir</button>
            : <a className="primary-link" href="/login">Ingresar <ArrowRight size={18} /></a>
          }
        </div>
      </header>

      <main>

        {/* hero */}
        <section className="hero" id="inicio" style={{ "--hero-image": `url(${event.imagenPrincipal})` }}>
          <div className="hero-content">
            <p className="eyebrow">{event.subtitulo}</p>
            <h1>{event.nombre}</h1>
            <p className="hero-copy">{event.descripcion}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#tickets">Entradas <Ticket size={19} /></a>
              <a className="button button-ghost" href="#agenda">Fechas <CalendarDays size={19} /></a>
            </div>
          </div>
          <img className="hero-poster" src={event.imagenSecundaria} alt="BQE en vivo" />
        </section>

        {/* info strip */}
        <section className="info-strip">
          <div><CalendarDays size={20} /><span>{formatShort(event.fechaInicio)} - {formatShort(event.fechaFin)}</span></div>
          <div><MapPin size={20} /><span>{event.ubicacion}</span></div>
          <div><Users size={20} /><span>{countDays(event.fechaInicio, event.fechaFin)} dias de temporada</span></div>
        </section>

        {/* agenda */}
        <section className="section" id="agenda">
          <div className="section-heading">
            <p className="eyebrow">Agenda</p>
            <h2>Fechas principales</h2>
          </div>
          <div className="date-grid">
            {data.fechas.map(date => (
              <button key={date.id} className={selectedDateId === date.id ? "date-card active" : "date-card"} onClick={() => setSelectedDateId(date.id)} type="button">
                <span>{formatDate(date.fecha)}</span>
                <strong>{date.titulo}</strong>
                <small><Clock size={15} /> {date.hora}</small>
              </button>
            ))}
          </div>
        </section>

        {/* tickets */}
        <section className="section ticket-section" id="tickets">
          <div className="section-heading">
            <p className="eyebrow">Entradas</p>
            <h2>Sistema simple de venta</h2>
          </div>
          <div className="ticket-system">
            <div className="ticket-list">
              {data.tickets.map(ticket => (
                <article className="ticket-row" key={ticket.id}>
                  <div><span>{ticket.nombre}</span><p>{ticket.detalle}</p></div>
                  <strong>{moneyFmt.format(ticket.precio)}</strong>
                  <div className="quantity-control">
                    <button onClick={() => restar(ticket.id)} type="button"><Minus size={16} /></button>
                    <output>{quantities[ticket.id]}</output>
                    <button onClick={() => sumar(ticket.id)} type="button"><Plus size={16} /></button>
                  </div>
                </article>
              ))}
            </div>
            <div className="checkout-stack">
              {/* si no hay sesión lleva al login */}
              {!user && <div style={{ padding: "1rem", textAlign: "center" }}><a href="/login" className="button button-primary">Ingresá para reservar</a></div>}
              {/* formulario de compra */}
              <Checkout user={user} selectedDate={selectedDate} ticketCount={ticketCount} total={total} />
            </div>
          </div>
        </section>

        {/* organizador */}
        <section className="section organizer-section" id="organizador">
          <div>
            <p className="eyebrow">{organizer.nombre}</p>
            <h2>Produccion de verano</h2>
            <p>After beach, club night y fechas especiales para una temporada completa frente al mar.</p>
          </div>
          <FlyerCarousel flyers={data.flyers} />
        </section>

      </main>

      {/* footer */}
      <footer className="site-footer">
        <strong>{organizer.nombre}</strong>
        <div className="footer-links">
          <a href={"mailto:" + organizer.email}>{organizer.email}</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={17} /> {organizer.instagram}</a>
        </div>
      </footer>

    </div>
  );
}

export default App;
