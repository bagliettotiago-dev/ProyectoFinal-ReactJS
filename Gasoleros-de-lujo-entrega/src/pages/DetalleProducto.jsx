import SEO from "../components/SEO.jsx";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { obtenerProductos } from "../services/productosService.js";
const money = value => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value);

export default function DetalleProducto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    const controller = new AbortController();
    async function cargarDetalle() {
      try {
        const data = await obtenerProductos();
        setProducto(data.find(item => item.id === id) || null);
      } catch (err) {
        if (err.name !== "AbortError") setError("No pudimos cargar los detalles de este viaje.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    setLoading(true); setError(""); setProducto(null); setAdded(false); setCantidad(1);
    cargarDetalle();
    return () => controller.abort();
  }, [id]);

  if (loading) return <section className="container section"><p className="notice">Cargando detalles del viaje…</p></section>;
  if (error || !producto) return <section className="container section"><div className="no-results"><h1>{error ? "Ups, hubo un problema" : "No encontramos ese viaje"}</h1><p>{error || "Puede que el destino ya no esté disponible."}</p><Link className="button" to="/productos">Volver a destinos</Link></div></section>;

  return <section className="container section"><SEO title={producto.titulo} description={producto.descripcion} /><Link className="back-link" to="/productos">← Volver a destinos</Link><div className="detail-layout">
    <div className="detail-image-wrap"><img className="detail-image" src={producto.imagen} alt={producto.destino} /><span className="category-tag">{producto.categoria}</span></div>
    <div className="detail-copy"><span className="eyebrow">{producto.destino}</span><h1>{producto.titulo}</h1><p className="detail-duration">◷ {producto.duracion}</p><p className="detail-description">{producto.descripcion}</p><h2 className="includes-title">¿Qué incluye?</h2><ul className="includes-list">{producto.incluye.map(item => <li key={item}><span>✓</span>{item}</li>)}</ul><p className="detail-price">{money(producto.precio)} <small>ARS</small></p><p className="muted small-note">Precio ilustrativo del proyecto. La disponibilidad y las condiciones deben confirmarse.</p>
      <div className="quantity-row"><span>Cantidad</span><div className="quantity"><button aria-label="Restar cantidad" onClick={() => setCantidad(value => Math.max(1, value - 1))}>−</button><span>{cantidad}</span><button aria-label="Sumar cantidad" onClick={() => setCantidad(value => value + 1)}>+</button></div></div>
      <button className="button button-accent full" onClick={() => { addToCart(producto, cantidad); setAdded(true); }}>Agregar al carrito</button>{added && <p className="success-message" role="status">¡Agregado al carrito! <Link to="/carrito">Ver carrito →</Link></p>}
    </div></div></section>;
}
