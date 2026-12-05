import ItemListContainer from "../components/ItemListContainer.jsx";
import SEO from "../components/SEO.jsx";
export default function Productos() {
  return <section className="container section"><SEO title="Destinos" description="Buscá paquetes, vuelos y hoteles para tu próximo viaje." /><div className="page-intro"><span className="eyebrow">EL VIAJE QUE ESTÁS IMAGINANDO</span><h1>Explorá nuestros destinos</h1><p>Buscá por nombre o filtrá por paquetes, vuelos y hoteles para encontrar tu próxima aventura.</p></div><ItemListContainer /></section>;
}
