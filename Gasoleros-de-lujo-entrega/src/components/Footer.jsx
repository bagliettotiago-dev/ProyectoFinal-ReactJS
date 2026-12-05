import { Link } from "react-router-dom";
const equipo = [
  { iniciales: "ML", nombre: "Mauricio Luque", rol: "Desarrollo Front-End" },
  { iniciales: "TB", nombre: "Tiago Baglietto", rol: "Diseño UI/UX" },
  { iniciales: "CL", nombre: "Matias Abreu", rol: "Pruebas y calidad" }
];
export default function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <section><Link to="/" className="footer-brand">Gasoleros de Lujo</Link><p>Viajes de primera al alcance de todos.</p><p><Link to="/contacto">Contacto</Link> · contacto@gasolerosdelujo.com</p><small>Proyecto educativo: datos de contacto de ejemplo.</small></section>
    <section><h2>Conocé al equipo</h2><div className="team">{equipo.map(persona => <article className="team-card" key={persona.iniciales}><b>{persona.iniciales}</b><div><h3>{persona.nombre}</h3><p>{persona.rol}</p></div></article>)}</div></section>
  </div><div className="footer-bottom">© {new Date().getFullYear()} Gasoleros de Lujo · Hecho para viajar mejor</div></footer>;
}
