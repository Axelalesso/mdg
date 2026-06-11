import "./Servicios.css";

const servicios = [
  {
    title: "Habilitaciones Comerciales",
    description:
      "Asesoramiento y gestión integral para habilitaciones comerciales y cumplimiento de requisitos normativos."
  },
  {
    title: "Capacitaciones",
    description:
      "Capacitaciones en higiene, seguridad laboral, prevención de riesgos y distintas temáticas relacionadas con la actividad."
  },
  {
    title: "Mediciones y Protocolos",
    description:
      "Realización de protocolos de ruido (Res. SRT 85/12), iluminación (Res. SRT 84/12) y puesta a tierra (Res. SRT 900/15)."
  },
  {
    title: "Programas de Seguridad",
    description:
      "Elaboración y presentación de programas de seguridad según Resoluciones SRT 51/97, 35/98 y 319/99."
  },
  {
    title: "Acompañamiento ante Organismos de Control",
    description:
      "Asistencia profesional durante inspecciones y requerimientos de organismos y entidades de control."
  },
  {
    title: "Planes de Evacuación y Emergencia",
    description:
      "Diseño, implementación y actualización de planes de evacuación y respuesta ante emergencias."
  },
  {
    title: "Control Ambiental",
    description:
      "Memorias descriptivas y planes de gestión integral de residuos."
  },
  {
    title: "Planos de Evacuación",
    description:
      "Confección de planos de evacuación conforme a las exigencias de seguridad y protección contra incendios."
  }
];

function Servicios() {
  return (
    <section className="servicios" id="servicios">
      <div className="container">
        <span className="section-tag">Nuestros Servicios</span>

        <h2>
          Soluciones integrales en Higiene & Seguridad laboral
        </h2>

        <div className="servicios-grid">
          {servicios.map((servicio, index) => (
            <article className="servicio-card" key={index}>
              <h3>{servicio.title}</h3>
              <p>{servicio.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Servicios;