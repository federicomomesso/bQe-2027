import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { login, register } from "../auth";

// formulario vacío
const emptyForm = { name: "", email: "", password: "" };

function Login() {

  // modo activo: login o registro
  const [mode, setMode] = useState("login");

  // campos del formulario
  const [form, setForm] = useState(emptyForm);

  // mensaje de error
  const [error, setError] = useState("");

  // para redirigir al home después de loguearse
  const navigate = useNavigate();

  const isRegister = mode === "register";

  // actualiza el campo del form que cambió
  function update(field, value) {
    setForm({ ...form, [field]: value });
    setError("");
  }

  // maneja el submit del form
  function submit(e) {
    e.preventDefault();
    const result = isRegister ? register(form) : login(form);
    if (result.error) { setError(result.error); return; }
    // si salió bien vuelve a la página principal
    navigate("/");
  }

  return (
    <div className="app-shell" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>

      <div style={{ width: "100%", maxWidth: "420px", padding: "0 1.25rem" }}>

        {/* título */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "baseline", gap: "8px", fontWeight: 900, textDecoration: "none" }}>
            <span style={{ fontSize: "1.8rem", color: "#8fffe2" }}>bQe</span>
            <small style={{ color: "#8fffe2", fontSize: "0.9rem" }}>2027</small>
          </a>
          <p style={{ color: "rgba(247,255,252,0.6)", marginTop: "0.5rem", fontSize: "0.9rem" }}>
            {isRegister ? "Creá tu cuenta para reservar entradas" : "Ingresá para reservar entradas"}
          </p>
        </div>

        {/* card de auth */}
        <aside className="auth-card">

          {/* tabs login / registro */}
          <div className="auth-tabs">
            <button className={!isRegister ? "active" : ""} onClick={() => setMode("login")} type="button">
              Iniciar sesion
            </button>
            <button className={isRegister ? "active" : ""} onClick={() => setMode("register")} type="button">
              Registrarse
            </button>
          </div>

          <form className="auth-form" onSubmit={submit}>
            {/* campo nombre solo en registro */}
            {isRegister && (
              <label>Nombre
                <input type="text" value={form.name} placeholder="Tu nombre" onChange={(e) => update("name", e.target.value)} />
              </label>
            )}
            <label>Email
              <input type="email" value={form.email} placeholder="mail@ejemplo.com" onChange={(e) => update("email", e.target.value)} />
            </label>
            <label>Clave
              <input type="password" value={form.password} placeholder="Minimo 4 caracteres" onChange={(e) => update("password", e.target.value)} />
            </label>

            {error && <p className="auth-error">{error}</p>}

            <button className="button button-primary" type="submit">
              {isRegister ? "Crear cuenta" : "Entrar"} <ArrowRight size={18} />
            </button>
          </form>

        </aside>

        {/* link para volver */}
        <p style={{ textAlign: "center", marginTop: "1.25rem", color: "rgba(247,255,252,0.5)", fontSize: "0.85rem" }}>
          <a href="/" style={{ color: "#8fffe2" }}>← Volver al inicio</a>
        </p>

      </div>
    </div>
  );
}

export default Login;
