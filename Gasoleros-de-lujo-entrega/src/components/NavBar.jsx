import { Link, NavLink } from "react-router-dom";
import { FiUser, FiLogIn, FiSettings } from "react-icons/fi";
import CartWidget from "./CartWidget.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function NavBar() {
  const { user } = useAuth();
  return <nav className="nav" aria-label="Navegación principal">
    <Link to="/" className="brand"><span className="brand-mark">G</span><span>Gasoleros <b>de Lujo</b></span></Link>
    <div className="nav-links">
      <NavLink to="/" end>Inicio</NavLink><NavLink to="/productos">Destinos</NavLink><NavLink to="/contacto">Contacto</NavLink>
      {user ? <NavLink to="/admin"><FiSettings /> Gestión</NavLink> : <NavLink to="/login"><FiLogIn /> Ingresar</NavLink>}
    </div>
    <CartWidget />
  </nav>;
}
