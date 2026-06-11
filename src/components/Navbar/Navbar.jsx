import { Link } from "react-router-dom";
import React, { useState } from 'react';
import './navbar.css';
import { FaInstagram,FaBars, FaTimes } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Función para abrir/cerrar el menú
  const toggleMenu = () => setIsOpen(!isOpen);

  // Función para cerrar el menú al hacer clic en un link
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/" onClick={closeMenu}>
          <img src="/img/logo.png" alt="Logo Coa Construcciones" className="logo-img" />
        </Link>
      </div>

      {/* ICONO HAMBURGUESA: Solo se mostrará en el celu vía CSS */}
      <div className="menu-hamburguesa" onClick={toggleMenu}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* ITEMS DE NAVEGACIÓN */}
      <div className={`nav-items ${isOpen ? "open" : ""}`}>
        <a href="/" onClick={closeMenu}>Inicio</a>
        <a href="#servicios" onClick={closeMenu}>Servicios</a>
        <a href="#nosotros" onClick={closeMenu}>Nosotros</a>
        <a href="#contacto" onClick={closeMenu}>Contacto</a>
        
        {/* Redes sociales dentro del menú (solo se ven en el celu) */}
        <div className="nav-social-mobile">
          <a href="https://www.instagram.com/consultora.mdgsh/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://wa.me/5493794861392" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp className="social-icon" />
          </a>
        </div>
      </div>

      {/* REDES SOCIALES ESCRITORIO: Se ocultarán en el celu vía CSS */}
      <div className="nav-social">
        <a href="https://www.instagram.com/consultora.mdgsh/" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="social-icon" />
        </a>
        <a href="https://wa.me/5493794861392" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp className="social-icon" />
        </a>
      </div>
    </nav>
  );
}