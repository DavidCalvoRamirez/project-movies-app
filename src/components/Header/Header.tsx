import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="container__header">
      <h1 className="title">CyberVision</h1>

      <nav className="menu__header">
        <Link to="/" className="menu__button">
          Inicio
        </Link>

        <Link to="/about" className="menu__button">
          Acerca de mí
        </Link>
      </nav>
    </header>
  );
}
