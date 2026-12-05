import { Link } from "react-router-dom";
import { FiArrowRight, FiMapPin, FiClock } from "react-icons/fi";
const money = value => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value);
const categoryLabel = category => ({ paquetes: "Paquete", vuelos: "Vuelo", hoteles: "Hotel" }[category] || category);
export default function Item({ producto }) {
  return <article className="product-card h-100">
    <Link className="product-image-link" to={`/producto/${producto.id}`} aria-label={`Ver ${producto.titulo}`}>
      <img src={producto.imagen} alt={producto.destino || producto.titulo} loading="lazy" onError={event => { event.currentTarget.src = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"; }} />
      <span className="category-tag">{categoryLabel(producto.categoria)}</span>
      {producto.destacado && <span className="featured-tag">Recomendado</span>}
    </Link>
    <div className="product-body"><span className="destination"><FiMapPin /> {producto.destino}</span><h3><Link to={`/producto/${producto.id}`}>{producto.titulo}</Link></h3>
      <p className="duration"><FiClock /> {producto.duracion}</p><p className="price">{money(producto.precio)} <small>/ por persona o reserva</small></p>
      <Link className="button button-outline full" to={`/producto/${producto.id}`}>Ver detalles <FiArrowRight /></Link>
    </div>
  </article>;
}
