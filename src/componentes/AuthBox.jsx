import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { login, register } from "../auth";

const emptyForm = { name: "", email: "", password: "" };

function AuthBox({ user, onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const isRegister = mode === "register";

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function submit(event) {
    event.preventDefault();

    const result = isRegister ? register(form) : login(form);

    if (result.error) {
      setError(result.error);
      return;
    }

    setForm(emptyForm);
    onLogin(result.user);
  }

  return (
    <aside className="auth-card">
      <div className="auth-tabs" aria-label="Acceso de usuario">
        <button
          className={!isRegister ? "active" : ""}
          onClick={() => setMode("login")}
          type="button"
        >
          Iniciar sesion
        </button>
        <button
          className={isRegister ? "active" : ""}
          onClick={() => setMode("register")}
          type="button"
        >
          Registrarse
        </button>
      </div>

      {user ? (
        <div className="user-box">
          <CheckCircle2 size={19} />
          <div>
            <span>Cuenta activa</span>
            <strong>{user.email}</strong>
          </div>
        </div>
      ) : (
        <form className="auth-form" onSubmit={submit}>
          {isRegister && (
            <label>
              Nombre
              <input
                onChange={(event) => update("name", event.target.value)}
                placeholder="Tu nombre"
                type="text"
                value={form.name}
              />
            </label>
          )}
          <label>
            Email
            <input
              onChange={(event) => update("email", event.target.value)}
              placeholder="mail@ejemplo.com"
              type="email"
              value={form.email}
            />
          </label>
          <label>
            Clave
            <input
              onChange={(event) => update("password", event.target.value)}
              placeholder="Minimo 4 caracteres"
              type="password"
              value={form.password}
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button className="button button-primary" type="submit">
            {isRegister ? "Crear cuenta" : "Entrar"}
            <ArrowRight size={18} />
          </button>
        </form>
      )}
    </aside>
  );
}

export default AuthBox;
