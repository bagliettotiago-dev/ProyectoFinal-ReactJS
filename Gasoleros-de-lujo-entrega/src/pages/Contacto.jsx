import SEO from "../components/SEO.jsx";
import { useState } from "react";
const initialForm = { nombre: "", email: "", destino: "", mensaje: "" };
export default function Contacto() {
  const [form, setForm] = useState(initialForm);
  const [enviado, setEnviado] = useState(false);
  function handleChange(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setEnviado(false);
  }
  function handleSubmit(event) {
    event.preventDefault();
    setEnviado(true);
    setForm(initialForm);
  }
  return <section className="container section contact-section"><SEO title="Contacto" description="Contactate con Gasoleros de Lujo para planificar tu viaje." /><div className="contact-intro"><span className="eyebrow">ESTAMOS PARA AYUDARTE</span><h1>Hablemos de tu próximo viaje</h1><p>¿Tenés dudas sobre un paquete o querés una recomendación? Completá el formulario y te mostraremos una confirmación de envío de demostración.</p><div className="contact-detail"><span>✉</span><div><b>Correo de contacto</b><p>contacto@gasolerosdelujo.com</p></div></div><div className="contact-detail"><span>✧</span><div><b>Una idea, muchos destinos</b><p>Contanos qué tipo de experiencia estás buscando.</p></div></div></div>
    <form className="contact-form" onSubmit={handleSubmit}><h2>Dejanos tu consulta</h2><p className="muted">Los campos marcados con * son obligatorios.</p><label htmlFor="nombre">Nombre completo *</label><input id="nombre" name="nombre" value={form.nombre} onChange={handleChange} autoComplete="name" required minLength={2} placeholder="Tu nombre" />
      <label htmlFor="email">Correo electrónico *</label><input id="email" name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required placeholder="tu@email.com" />
      <label htmlFor="destino">Destino que te interesa</label><input id="destino" name="destino" value={form.destino} onChange={handleChange} placeholder="Ej.: Bariloche, Río de Janeiro…" />
      <label htmlFor="mensaje">¿Cómo podemos ayudarte? *</label><textarea id="mensaje" name="mensaje" value={form.mensaje} onChange={handleChange} required minLength={10} rows={5} placeholder="Contanos un poco sobre el viaje que tenés en mente…" />
      <button className="button button-accent full" type="submit">Enviar consulta →</button>
      {enviado && <p className="success-message form-success" role="status">¡Gracias por tu consulta, {form.nombre || "viajero/a"}! El formulario funciona como demostración y todavía no envía correos reales.</p>}
      <small>Nota: para enviar correos reales se necesita conectar un servicio o un backend.</small>
    </form></section>;
}
