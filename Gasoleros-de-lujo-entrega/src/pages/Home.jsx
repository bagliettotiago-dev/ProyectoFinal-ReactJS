import SEO from "../components/SEO.jsx";
import { Link } from "react-router-dom";
import ItemListContainer from "../components/ItemListContainer.jsx";

export default function Home() {
  return <><SEO title="Inicio" description="Descubrí paquetes, vuelos y hoteles con Gasoleros de Lujo." />
    <section className="hero"><div className="hero-photo" aria-hidden="true"></div><div className="container hero-content">
      <span className="eyebrow eyebrow-light">TU PRÓXIMA AVENTURA EMPIEZA ACÁ</span>
      <h1>El mundo es enorme.<br/><em>Tu próximo viaje, también.</em></h1>
      <p>Encontrá escapadas, vuelos y alojamientos para convertir las ganas de viajar en tu próxima historia.</p>
      <Link className="button button-accent" to="/productos">Explorar destinos <span aria-hidden="true">→</span></Link>
      <div className="hero-note"><span>✦</span> Ideas para viajar más y disfrutar mejor</div>
    </div></section>
    <section className="container section"><div className="section-heading"><div><span className="eyebrow">ELEGIDOS PARA VOS</span><h2>Inspirate para tu próximo viaje</h2><p>Opciones seleccionadas para empezar a planear.</p></div><Link className="section-link" to="/productos">Ver todos los viajes →</Link></div><ItemListContainer destacados /></section>
    <section className="why-section"><div className="container why-grid"><div><span className="eyebrow">VIAJAR PUEDE SER MÁS SIMPLE</span><h2>Menos vueltas.<br/><em>Más experiencias.</em></h2><p>Buscá por destino, compará opciones y armá tu selección desde un solo lugar.</p><Link to="/contacto" className="text-link">¿Tenés dudas? Hablemos →</Link></div><div className="benefit-list"><article><span>⌕</span><div><h3>Encontrá tu próximo destino</h3><p>Buscá por nombre, lugar o tipo de viaje.</p></div></article><article><span>♡</span><div><h3>Opciones para distintos planes</h3><p>Escapadas, vuelos y alojamientos en un catálogo.</p></div></article><article><span>✓</span><div><h3>Planificá a tu ritmo</h3><p>Agregá opciones al carrito y revisá el total estimado.</p></div></article></div></div></section>
  </>;
}
