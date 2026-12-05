import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function CartWidget() {
  const { totalItems } = useCart();
  return <Link to="/carrito" className="cart-link" aria-label={`Carrito, ${totalItems} artículos`}>
    <span aria-hidden="true">🧳</span><span className="cart-label">Carrito</span><span className="count">{totalItems}</span>
  </Link>;
}
