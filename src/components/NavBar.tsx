import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [user, setUser] = useState<{ name: string; points: number } | null>(null);

  const handleLogin = () => setUser({ name: "Francisco", points: 1200 });
  const handleLogout = () => setUser(null);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">MiTienda</Link>
        <Link to="/products">Productos</Link>
        <Link to="/buy-points">Comprar Puntos</Link>
        <Link to="/redeem">Canjear</Link>
      </div>

      <div className="navbar-right">
        {user ? (
          <>
            <span>Hola, <b>{user.name}</b>!</span>
            <span className="points">Puntos: {user.points}</span>
            <button onClick={handleLogout}>Cerrar sesión</button>
          </>
        ) : (
          <button onClick={handleLogin}>Iniciar sesión</button>
        )}
      </div>
    </nav>
  );
}
