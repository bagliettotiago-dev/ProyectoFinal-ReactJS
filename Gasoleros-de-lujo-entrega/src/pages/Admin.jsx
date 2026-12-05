import { useEffect, useState } from "react";
import { Alert, Col, Row, Spinner } from "react-bootstrap";
import { FiEdit2, FiPlus, FiTrash2, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import { obtenerProductos, crearProducto, actualizarProducto, eliminarProducto } from "../services/productosService.js";
import { ActionButton } from "../components/ActionButton.jsx";
import SEO from "../components/SEO.jsx";

const empty = { titulo: "", precio: "", categoria: "paquetes", destino: "", duracion: "", imagen: "", descripcion: "", incluyeTexto: "", destacado: false };
export default function Admin() {
  const { user, logout, firebaseConfigured } = useAuth();
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setLoading(true); setError("");
    try { setProductos(await obtenerProductos()); }
    catch (err) { setError(err.message || "No se pudieron cargar los productos."); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm(current => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }
  function edit(product) {
    setEditingId(product.id);
    setForm({ ...empty, ...product, incluyeTexto: (product.incluye || []).join("\n") });
    setNotice(""); setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function reset() { setEditingId(null); setForm(empty); }

  async function submit(e) {
    e.preventDefault(); setSaving(true); setError(""); setNotice("");
    const product = { ...form, precio: Number(form.precio), incluye: form.incluyeTexto.split("\n").map(v => v.trim()).filter(Boolean) };
    delete product.incluyeTexto;
    try {
      if (editingId) await actualizarProducto(editingId, product);
      else await crearProducto(product);
      setNotice(editingId ? "Producto actualizado correctamente." : "Producto creado correctamente.");
      reset(); await load();
    } catch (err) { setError(err.message || "No se pudo guardar el producto."); }
    finally { setSaving(false); }
  }

  async function remove(product) {
    const confirmed = window.confirm(`¿Seguro que querés eliminar "${product.titulo}"? Esta acción no se puede deshacer.`);
    if (!confirmed) return;
    setError(""); setNotice("");
    try {
      await eliminarProducto(product.id);
      setProductos(current => current.filter(item => item.id !== product.id));
      setNotice("Producto eliminado correctamente.");
      if (editingId === product.id) reset();
    } catch (err) { setError(err.message || "No se pudo eliminar el producto."); }
  }

  return <section className="container section admin-section">
    <SEO title="Panel de gestión" description="Administración del catálogo de viajes." />
    <div className="admin-heading"><div><span className="eyebrow">ÁREA PRIVADA</span><h1>Panel de gestión</h1><p>Sesión iniciada como {user?.email}</p></div><button className="button button-outline" onClick={logout}><FiLogOut /> Cerrar sesión</button></div>
    {!firebaseConfigured && <Alert variant="warning">El catálogo se muestra desde productos.json. Para crear, editar o eliminar datos, configurá Firebase y Firestore en el archivo .env.</Alert>}
    {error && <Alert variant="danger" role="alert">{error}</Alert>}
    {notice && <Alert variant="success" role="status">{notice}</Alert>}
    <div className="admin-form-card">
      <h2>{editingId ? "Editar producto" : "Agregar producto"}</h2>
      <form onSubmit={submit}>
        <Row className="g-3">
          <Col md={6}><label>Nombre del producto *<input className="form-control" name="titulo" value={form.titulo} onChange={change} required /></label></Col>
          <Col md={3}><label>Precio (ARS) *<input className="form-control" name="precio" type="number" min="1" step="1" value={form.precio} onChange={change} required /></label></Col>
          <Col md={3}><label>Categoría *<select className="form-select" name="categoria" value={form.categoria} onChange={change}><option value="paquetes">Paquetes</option><option value="vuelos">Vuelos</option><option value="hoteles">Hoteles</option></select></label></Col>
          <Col md={6}><label>Destino *<input className="form-control" name="destino" value={form.destino} onChange={change} required /></label></Col>
          <Col md={6}><label>Duración<input className="form-control" name="duracion" value={form.duracion} onChange={change} /></label></Col>
          <Col md={12}><label>URL de imagen<input className="form-control" name="imagen" type="url" value={form.imagen} onChange={change} placeholder="https://..." /></label></Col>
          <Col md={12}><label>Descripción<textarea className="form-control" name="descripcion" rows="3" value={form.descripcion} onChange={change} /></label></Col>
          <Col md={12}><label>Incluye (un elemento por línea)<textarea className="form-control" name="incluyeTexto" rows="3" value={form.incluyeTexto} onChange={change} /></label></Col>
          <Col md={12}><label className="checkbox-label"><input type="checkbox" name="destacado" checked={Boolean(form.destacado)} onChange={change} /> Producto destacado</label></Col>
        </Row>
        <div className="admin-form-actions"><ActionButton type="submit" disabled={saving || !firebaseConfigured}>{saving ? "Guardando…" : <><FiPlus /> {editingId ? "Guardar cambios" : "Crear producto"}</>}</ActionButton>{editingId && <button type="button" className="button button-outline" onClick={reset}>Cancelar edición</button>}</div>
      </form>
    </div>
    <div className="admin-list-heading"><h2>Productos registrados</h2><button className="button button-outline" onClick={load}>Actualizar lista</button></div>
    {loading ? <p className="loading-line"><Spinner animation="border" size="sm" /> Cargando productos…</p> : <div className="admin-products">{productos.map(product => <article className="admin-product" key={product.id}><div><strong>{product.titulo}</strong><span>{product.destino} · ${Number(product.precio).toLocaleString("es-AR")}</span></div><div className="admin-product-actions"><button aria-label={`Editar ${product.titulo}`} onClick={() => edit(product)}><FiEdit2 /> Editar</button><button className="danger-link" aria-label={`Eliminar ${product.titulo}`} onClick={() => remove(product)}><FiTrash2 /> Eliminar</button></div></article>)}</div>}
  </section>;
}
