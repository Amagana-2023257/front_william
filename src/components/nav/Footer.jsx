import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "../logo/Logo";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-12 text-white/90"
      style={{ backgroundColor: "#192854", fontFamily: "'Altivo','Verdana','system-ui',sans-serif" }}
    >
      {/* Pleca bandera superior */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#24B2E3] via-white to-[#24B2E3]" />

      <div className="max-w-[1200px] mx-auto px-4 pt-10 pb-4 grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
        {/* Marca / descripción */}
        <div>
          <Logo variant="horizontal" size={34} />
          <p className="mt-3 text-white/80 max-w-[540px]">
            Plataforma institucional orientada a la transparencia y la eficiencia,
            con una experiencia moderna y accesible.
          </p>
        </div>

        {/* Navegación */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h6 className="m-0 mb-2 text-sm tracking-wide text-[#CFE2FF] uppercase">Plataforma</h6>
            <Link to="/" className="block no-underline text-white/85 py-1 hover:underline">Inicio</Link>
            <Link to="/servicios" className="block no-underline text-white/85 py-1 hover:underline">Servicios</Link>
            <Link to="/contacto" className="block no-underline text-white/85 py-1 hover:underline">Contacto</Link>
            <Link to="/dashboard" className="block no-underline text-white/85 py-1 hover:underline">Dashboard</Link>
          </div>

          <div>
            <h6 className="m-0 mb-2 text-sm tracking-wide text-[#CFE2FF] uppercase">Recursos</h6>
            <Link to="/faq" className="block no-underline text-white/85 py-1 hover:underline">Preguntas frecuentes</Link>
            <Link to="/terminos" className="block no-underline text-white/85 py-1 hover:underline">Términos</Link>
            <Link to="/privacidad" className="block no-underline text-white/85 py-1 hover:underline">Privacidad</Link>
          </div>
        </div>

        {/* Contacto */}
        <div>
          <h6 className="m-0 mb-2 text-sm tracking-wide text-[#CFE2FF] uppercase">Contacto</h6>
          <p className="m-0 text-white/85 inline-flex items-center gap-2">
            <Mail className="h-4 w-4" /> atencion@institucion.gob.gt
          </p>
          <p className="m-0 text-white/85 inline-flex items-center gap-2 mt-1">
            <Phone className="h-4 w-4" /> +502 0000 0000
          </p>
          <p className="m-0 text-white/80 inline-flex items-center gap-2 mt-1">
            <MapPin className="h-4 w-4" /> Ciudad de Guatemala, Guatemala
          </p>
          <p className="m-0 mt-2 text-white/70 text-sm inline-flex items-center gap-2">
            <Clock className="h-4 w-4" /> Lunes a Viernes, 8:00–17:00
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-3 text-white/80">
        <small>© {year} — Todos los derechos reservados.</small>
      </div>
    </footer>
  );
};

export default Footer;
