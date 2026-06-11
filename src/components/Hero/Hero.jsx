import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">

        <h1>
          Higiene, Seguridad <br></br>
          &<br></br> 
          Ambiente
        </h1>

        <p>
          Brindamos asesoramiento integral en higiene y seguridad laboral,
          prevención de riesgos, capacitaciones y cumplimiento normativo.
        </p>

        <div className="hero-buttons">
          <a href="#servicios" className="btn-primary">
            Nuestros Servicios
          </a>

          <a href="#contacto" className="btn-secondary">
            Solicitar Asesoramiento
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;


