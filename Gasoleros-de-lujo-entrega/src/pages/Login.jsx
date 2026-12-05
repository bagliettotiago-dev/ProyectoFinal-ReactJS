import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiLogIn, FiUserPlus } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import SEO from "../components/SEO.jsx";

export default function Login({ register = false }) {
  const { login, register: createAccount, firebaseConfigured } = useAuth();
  const [form, setForm] = useState({ nombre: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || "/admin";
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (register) await createAccount(form.nombre, form.email, form.password);
      else await login(form.email, form.password);
      navigate(destination, { replace: true });
    } catch (err) {
      const messages = {
        "auth/invalid-credential": "El correo o la contraseña no son correctos.",
        "auth/email-already-in-use": "Ese correo ya está registrado.",
        "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
        "auth/invalid-email": "El correo electrónico no es válido."
      };
      setError(messages[err.code] || err.message || "No se pudo completar la operación.");
    } finally { setBusy(false); }
  }

  return <section className="container section auth-section">
    <SEO title={register ? "Crear cuenta" : "Iniciar sesión"} description="Accedé a tu cuenta de Gasoleros de Lujo." />
    <div className="auth-card">
      <span className="eyebrow">GASOLEROS DE LUJO</span>
      <h1>{register ? "Crear una cuenta" : "Bienvenido de nuevo"}</h1>
      <p className="muted">{register ? "Registrate para acceder a las funciones privadas." : "Iniciá sesión para acceder al panel de gestión."}</p>
      {!firebaseConfigured && <p className="error-message" role="alert">Firebase todavía no está configurado. Copiá .env.example a .env y completá las credenciales de tu proyecto.</p>}
      <form onSubmit={submit}>
        {register && <label>Nombre completo<input name="nombre" value={form.nombre} onChange={change} required minLength={2} autoComplete="name" /></label>}
        <label>Correo electrónico<input name="email" type="email" value={form.email} onChange={change} required autoComplete="email" /></label>
        <label>Contraseña<input name="password" type="password" value={form.password} onChange={change} required minLength={6} autoComplete={register ? "new-password" : "current-password"} /></label>
        {error && <p className="error-message" role="alert">{error}</p>}
        <button className="button button-accent full" disabled={busy || !firebaseConfigured}>
          {register ? <FiUserPlus /> : <FiLogIn />} {busy ? "Procesando…" : register ? "Crear cuenta" : "Ingresar"}
        </button>
      </form>
      <p className="auth-switch">{register ? "¿Ya tenés cuenta?" : "¿Todavía no tenés cuenta?"} <Link to={register ? "/login" : "/registro"}>{register ? "Iniciá sesión" : "Registrate"}</Link></p>
    </div>
  </section>;
}
