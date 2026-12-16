import { SquareMenu, X } from "lucide-react";
import { useState } from "react";
import Main from "../main/Main"
import "./Header.css"
import { Link } from "react-router";
const Header = () => {
  const [abrir, setAbrir] = useState(false);
  return (
    <header className="header">
      <nav className="navbar__container">
        <p className="navbar__logo">Ariel Campoverde</p>
        <button className="navbar__btn" onClick={() => setAbrir(!abrir)}>
          {abrir ? <X size={28} /> : <SquareMenu size={28} />}
        </button>

        <ul className={`navbar__menu ${abrir ? "activo" : ""}`}>
          <li><a href="#">Inicio</a></li>
          <li><a href="#about">Sobre mi</a></li>
          <li><a href="#project">Proyectos</a></li>
          <li><a href="#experticie">Experticia</a></li>
          <li><a href="#contact">Contactos</a></li>
          <Link to="/login">Ingresar</Link>
          <Link to="/register">Registrar</Link>
        </ul>
      </nav>
      <Main/>
    </header> 
  )
}

export default Header