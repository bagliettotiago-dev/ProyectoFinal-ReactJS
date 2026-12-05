import {
  addDoc, collection, deleteDoc, doc, getDocs, updateDoc, setDoc
} from "firebase/firestore";
import { db, firebaseConfigured } from "../firebase/config.js";

const COLLECTION = "productos";

export async function obtenerProductos() {
  if (!firebaseConfigured || !db) {
    const response = await fetch("/productos.json");
    if (!response.ok) throw new Error("No se pudo obtener el catálogo local.");
    return response.json();
  }
  const snapshot = await getDocs(collection(db, COLLECTION));
  if (snapshot.empty) {
    // Primera ejecución: conserva los productos originales del JSON y los copia a Firestore.
    const response = await fetch("/productos.json");
    if (!response.ok) throw new Error("No se pudo cargar el catálogo inicial.");
    const initialProducts = await response.json();
    await Promise.all(initialProducts.map(product => {
      const { id, ...data } = product;
      return setDoc(doc(db, COLLECTION, String(id)), data);
    }));
    return initialProducts;
  }
  return snapshot.docs.map(item => ({ id: item.id, ...item.data() }));
}

function validarProducto(producto) {
  if (!producto.titulo?.trim()) throw new Error("El nombre del producto es obligatorio.");
  if (!Number.isFinite(Number(producto.precio)) || Number(producto.precio) <= 0)
    throw new Error("El precio debe ser un número mayor que cero.");
  if (!producto.destino?.trim()) throw new Error("El destino es obligatorio.");
  if (!producto.categoria) throw new Error("Seleccioná una categoría.");
}

export async function crearProducto(producto) {
  if (!db) throw new Error("Configurá Firebase para administrar productos.");
  validarProducto(producto);
  const { id, ...data } = producto;
  return addDoc(collection(db, COLLECTION), { ...data, precio: Number(data.precio) });
}
export async function actualizarProducto(id, producto) {
  if (!db) throw new Error("Configurá Firebase para administrar productos.");
  validarProducto(producto);
  const { id: ignored, ...data } = producto;
  return updateDoc(doc(db, COLLECTION, id), { ...data, precio: Number(data.precio) });
}
export async function eliminarProducto(id) {
  if (!db) throw new Error("Configurá Firebase para administrar productos.");
  return deleteDoc(doc(db, COLLECTION, id));
}
