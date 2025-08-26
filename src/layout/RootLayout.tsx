import { Outlet, NavLink } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RootLayout() {
  return (
    <div className="app">
      <Header />
      <nav className="nav">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/buy-points">Comprar puntos</NavLink>
        <NavLink to="/products">Productos</NavLink>
        <NavLink to="/redeem">Canjear</NavLink>
        <NavLink to="/checkout">Checkout</NavLink>
      </nav>
      <main className="container">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
