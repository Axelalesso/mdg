import { useState } from "react";
import "./Faq.css";

const preguntas = [
  {
    pregunta: "¿Qué sucede si mi empresa recibe una inspección?",
    respuesta:
      "Brindamos acompañamiento técnico para analizar los requerimientos, regularizar observaciones y cumplir con la normativa vigente."
  },
  {
    pregunta: "¿Es obligatorio contar con un Programa de Seguridad?",
    respuesta:
      "Dependiendo de la actividad desarrollada, puede ser obligatorio. Nuestro equipo evalúa cada caso y realiza la documentación necesaria."
  },
  {
    pregunta: "¿Realizan habilitaciones comerciales?",
    respuesta:
      "Sí. Asesoramos y gestionamos los requisitos relacionados con habilitaciones comerciales y documentación técnica."
  },
  {
    pregunta: "¿Cómo puedo evitar multas o sanciones?",
    respuesta:
      "La mejor estrategia es anticiparse. Mediante auditorías, capacitaciones y controles preventivos identificamos riesgos antes de que generen problemas."
  },
  {
    pregunta: "¿Atienden obras en construcción?",
    respuesta:
      "Sí. Trabajamos con constructoras y obras realizando programas de seguridad, capacitaciones y acompañamiento técnico."
  },
  {
    pregunta: "¿Ofrecen diagnóstico inicial?",
    respuesta:
      "Sí. Evaluamos la situación actual de la empresa para detectar incumplimientos y oportunidades de mejora."
  }
];

export default function Faq() {
  const [active, setActive] = useState(null);

  return (
    <section className="faq">
      <div className="container">

        <span className="section-tag">
          Preguntas Frecuentes
        </span>

        <h2>
          Resolvemos las dudas más comunes
        </h2>

        <div className="faq-list">

          {preguntas.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${
                active === index ? "active" : ""
              }`}
            >
              <button
                className="faq-question"
                onClick={() =>
                  setActive(
                    active === index ? null : index
                  )
                }
              >
                {item.pregunta}

                <span>
                  {active === index ? "−" : "+"}
                </span>
              </button>

              <div className="faq-answer">
                <p>{item.respuesta}</p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}