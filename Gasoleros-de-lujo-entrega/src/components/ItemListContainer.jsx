import { useEffect, useMemo, useState } from "react";
import { Alert, Col, Pagination, Row, Spinner } from "react-bootstrap";
import Item from "./Item.jsx";
import { obtenerProductos } from "../services/productosService.js";

const PAGE_SIZE = 6;
export default function ItemListContainer({ destacados = false }) {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [pagina, setPagina] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function cargarProductos() {
    setLoading(true); setError("");
    try {
      const data = await obtenerProductos();
      if (!Array.isArray(data)) throw new Error("El catálogo no tiene el formato esperado.");
      setProductos(data);
    } catch (err) { setError("No pudimos cargar los viajes. " + (err.message || "Intentá nuevamente.")); }
    finally { setLoading(false); }
  }
  useEffect(() => { cargarProductos(); }, []);

  const filtrados = useMemo(() => {
    const term = busqueda.trim().toLocaleLowerCase("es");
    return productos.filter(producto => {
      const matchesFeatured = !destacados || producto.destacado;
      const matchesCategory = categoria === "todas" || producto.categoria === categoria;
      const searchable = `${producto.titulo || ""} ${producto.destino || ""} ${producto.descripcion || ""} ${producto.categoria || ""}`.toLocaleLowerCase("es");
      return matchesFeatured && matchesCategory && searchable.includes(term);
    });
  }, [productos, busqueda, categoria, destacados]);

  const totalPages = Math.max(1, Math.ceil(filtrados.length / PAGE_SIZE));
  const visibles = filtrados.slice((pagina - 1) * PAGE_SIZE, pagina * PAGE_SIZE);
  useEffect(() => setPagina(1), [busqueda, categoria, destacados]);

  if (loading) return <p className="notice loading-line" role="status"><Spinner animation="border" size="sm" /> Preparando tus próximos destinos…</p>;
  if (error) return <Alert variant="danger" role="alert">{error}<button className="button button-outline ms-3" onClick={cargarProductos}>Volver a intentar</button></Alert>;

  return <div className="catalogue">
    <div className="catalogue-tools">
      <label className="search-box"><span aria-hidden="true">⌕</span><input type="search" value={busqueda} onChange={event => setBusqueda(event.target.value)} placeholder="Buscar destino, hotel o paquete…" aria-label="Buscar destinos" /></label>
      <label className="filter-box"><span>Tipo de viaje</span><select value={categoria} onChange={event => setCategoria(event.target.value)} aria-label="Filtrar por categoría"><option value="todas">Todas las categorías</option><option value="paquetes">Paquetes</option><option value="vuelos">Vuelos</option><option value="hoteles">Hoteles</option></select></label>
    </div>
    <div className="results-line"><span>{filtrados.length} {filtrados.length === 1 ? "opción encontrada" : "opciones encontradas"}</span>{(busqueda || categoria !== "todas") && <button className="text-button" onClick={() => { setBusqueda(""); setCategoria("todas"); }}>Limpiar filtros</button>}</div>
    {visibles.length ? <Row className="g-4">{visibles.map(producto => <Col key={producto.id} xs={12} sm={6} lg={4}><Item producto={producto} /></Col>)}</Row> : <div className="no-results"><span>🧭</span><h3>No encontramos viajes con esos filtros</h3><p>Probá con otro destino o seleccioná otra categoría.</p><button className="button" onClick={() => { setBusqueda(""); setCategoria("todas"); }}>Ver todos los viajes</button></div>}
    {totalPages > 1 && <Pagination className="catalogue-pagination" aria-label="Paginación de productos">
      <Pagination.Prev disabled={pagina === 1} onClick={() => setPagina(p => p - 1)} />
      {Array.from({ length: totalPages }, (_, index) => <Pagination.Item key={index + 1} active={pagina === index + 1} onClick={() => setPagina(index + 1)}>{index + 1}</Pagination.Item>)}
      <Pagination.Next disabled={pagina === totalPages} onClick={() => setPagina(p => p + 1)} />
    </Pagination>}
  </div>;
}
