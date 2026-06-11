import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import "./contact.css";

const Contacto = () => {
  const form = useRef();
  const [estado, setEstado] = useState("");
  const [cargando, setCargando] = useState(false);

  const enviarEmail = (e) => {
    e.preventDefault();
    setCargando(true);

    // Reemplaza estos valores con tus IDs de EmailJS
    emailjs.sendForm(
      "service_3c8el0n",
      "template_4aalkeq",
      form.current,
      "NetYuwxoezvAtSbXD"
    )
    .then(() => {
      setEstado("success");
      form.current.reset();
      setCargando(false);
      setTimeout(() => setEstado(""), 4000);
    })
    .catch(() => {
      setEstado("error");
      setCargando(false);
      setTimeout(() => setEstado(""), 4000);
    });
  };

  return (
    <section className="contacto-section-full" id="contacto">
      <div className="form-wrapper">
        <header className="form-header">
          <h2 id="contacto" className="form-title">Envianos tu mensaje</h2>
          <p className="form-subtitle">
            Complete el formulario y un asesor se comunicará a la brevedad.
          </p>
        </header>

        <form ref={form} onSubmit={enviarEmail} className="contact-form">
          <div className="input-group">
            <label>NOMBRE COMPLETO</label>
            <input type="text" name="user_name" placeholder="Ej: Juan Pérez" required />
          </div>

          <div className="input-group">
            <label>CORREO ELECTRÓNICO</label>
            <input type="email" name="user_email" placeholder="correo@empresa.com" required />
          </div>

          <div className="input-group">
            <label>TELÉFONO</label>
            <input type="tel" name="user_phone" placeholder="Ej: 11 5031 4600" />
          </div>

          {/* Campo Empresa Opcional incluido según el diseño solicitado */}
          <div className="input-group">
            <label>EMPRESA (OPCIONAL)</label>
            <input type="text" name="user_company" placeholder="Nombre de su empresa" />
          </div>

          <div className="input-group">
            <label>MENSAJE O REQUERIMIENTO</label>
            <textarea 
              name="message" 
              placeholder="Describa brevemente su necesidad..." 
              rows="4" 
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-button" disabled={cargando}>
            {cargando ? "ENVIANDO..." : "ENVIAR SOLICITUD"}
          </button>
        </form>
      </div>

      {/* Notificaciones flotantes */}
      {estado === "success" && <div className="toast success">✅ Enviado con éxito</div>}
      {estado === "error" && <div className="toast error">❌ Error al enviar</div>}
    </section>
  );
};

export default Contacto;