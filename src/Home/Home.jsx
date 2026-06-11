import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Faq from "../components/Faq/Faq";
import "./home.css"
import Hero from "../components/Hero/Hero";
import Servicios from "../components/Servicios/Servicios";
import Contacto from "../components/Contact/Contact";

export default function Landing() {
    return (
      <>
      <Navbar/>
      <div>
      <a
         href="https://wa.me/5493416599215"
         className="whatsapp-float"
         target="_blank"
      >
         <FaWhatsapp />
      </a>
      </div>

      <Hero/>

      <Servicios/>



      <section className="nosotros" id="nosotros">
  <div className="container">

    <div className="nosotros-grid">

      <div className="nosotros-image">
        <img
          src="/img/img1.PNG"
          alt="Equipo de Seguridad e Higiene"
        />
      </div>

      <div className="nosotros-content">

        <span className="section-tag">
          Quiénes Somos
        </span>

        <h2>
          Un aliado estratégico en Higiene, Seguridad & Ambiente
        </h2>

        <p>
          <strong>M.D.G Consultora</strong>, con sede en Corrientes,
          Argentina, es una firma especializada en Seguridad,
          Higiene y Ambiente.
        </p>

        <p>
          Liderada por un <strong>equipo de profesionales</strong> altamente capacitados,
          brindamos soluciones integrales para empresas de
          diversos sectores productivos.
        </p>

      </div>

    </div>

  </div>
</section>


<section className="comparacion">
  <div className="container">

    <span className="section-tag">
      Nuestra Diferencia
    </span>

    <h2>
      ¿Por qué elegir M.D.G Consultora?
    </h2>

    <p className="comparacion-subtitle">
      Un enfoque moderno, práctico y orientado a resultados para la
      gestión de Seguridad, Higiene y Salud Ocupacional.
    </p>

    <div className="comparison-table">

      <div className="comparison-header">
        <div></div>
        <div>Consultoría Tradicional</div>
        <div>M.D.G Consultora</div>
      </div>

      <div className="comparison-row">
        <span>Gestión documental</span>
        <span>✓</span>
        <span>✓</span>
      </div>

      <div className="comparison-row">
        <span>Acompañamiento personalizado</span>
        <span>Limitado</span>
        <span>✓</span>
      </div>

      <div className="comparison-row">
        <span>Uso de tecnología especializada</span>
        <span>Parcial</span>
        <span>✓</span>
      </div>

      <div className="comparison-row">
        <span>Asistencia en inspecciones</span>
        <span>Eventual</span>
        <span>✓</span>
      </div>

      <div className="comparison-row">
        <span>Capacitaciones adaptadas</span>
        <span>Estándar</span>
        <span>✓</span>
      </div>

      <div className="comparison-row">
        <span>Planes de mejora continua</span>
        <span>✕</span>
        <span>✓</span>
      </div>

    </div>

  </div>
</section>


<section className="problema">
  <div className="container">

    <div className="problema-layout">

      <div className="problema-content">

        <span className="section-tag">
          Prevención y Cumplimiento
        </span>

        <h2>
          Un incumplimiento hoy puede convertirse
          en una multa mañana.
        </h2>

        <p className="problema-description">
          Muchas empresas descubren problemas de seguridad e higiene
          recién cuando reciben una inspección o requerimiento.
          Nuestro trabajo es ayudarte a anticiparte y actuar a tiempo.
        </p>

        <div className="problema-grid">

          <div className="problema-card">
            <h3>Multas</h3>
            <p>Evitá sanciones por incumplimientos normativos.</p>
          </div>

          <div className="problema-card">
            <h3>Clausuras</h3>
            <p>Reducí riesgos que puedan afectar la continuidad operativa.</p>
          </div>

          <div className="problema-card">
            <h3>Inspecciones</h3>
            <p>Llegá preparado ante organismos de control.</p>
          </div>

          <div className="problema-card">
            <h3>Accidentes</h3>
            <p>Protegé a tus trabajadores y a tu organización.</p>
          </div>

        </div>

      </div>

      <div className="problema-image">
        <img
          src="/img/img2.PNG"
          alt="Inspección de seguridad industrial"
        />
      </div>

    </div>

  </div>
</section>


<section className="sectores">
  <div className="container">

    <span className="section-tag">
      Sectores
    </span>

    <h2>
      Soluciones para empresas
    </h2>

    <div className="sectores-grid">

  <div className="sector-card">
    <img src="/img/constructora.jpeg" alt="Constructoras" />
    <div className="sector-content">
      <h3>Constructoras</h3>
      <p>
        Asistencia técnica para obras con altos requerimientos de seguridad.
      </p>
    </div>
  </div>

  <div className="sector-card">
    <img src="/img/talleres.jpeg" alt="Industrias y Talleres" />
    <div className="sector-content">
      <h3>Industrias y Talleres</h3>
      <p>
        Gestión integral para minimizar riesgos y cumplir normativas.
      </p>
    </div>
  </div>

  <div className="sector-card">
    <img src="/img/comercio.jpg" alt="Comercios" />
    <div className="sector-content">
      <h3>Comercios</h3>
      <p>
        Regularización y habilitación para operar sin inconvenientes.
      </p>
    </div>
  </div>

  <div className="sector-card">
    <img src="/img/empresas.jpg" alt="Empresas Nuevas" />
    <div className="sector-content">
      <h3>Empresas Nuevas</h3>
      <p>
        Acompañamiento desde el inicio para evitar errores costosos.
      </p>
    </div>
  </div>

  <div className="sector-card">
    <img src="/img/inspeccion.jpg" alt="Inspecciones" />
    <div className="sector-content">
      <h3>Inspecciones Recientes</h3>
      <p>
        Respuesta rápida ante observaciones, multas o requerimientos.
      </p>
    </div>
  </div>

  <div className="sector-card">
    <img src="/img/regularizacion.jpeg" alt="Regularización Urgente" />
    <div className="sector-content">
      <h3>Regularización Urgente</h3>
      <p>
        Soluciones inmediatas para evitar clausuras y sanciones.
      </p>
    </div>
  </div>

  <div className="sector-card">
    <img src="/img/agropecuaria.jpg" alt="Agropecuaria" />
    <div className="sector-content">
      <h3>Agropecuaria</h3>
      <p>
        Realizamos evaluación y análisis de riesgos, capacitamos y entrenamos al personal, gestionamos e implementamos el respaldo legal documentado según normativa vigente.
      </p>
    </div>
  </div>

</div>

  </div>
</section>


<Faq/>

<Contacto/>
      
      
      <Footer/>
      
      </>
   );
}