import Image from "next/image";
import type { CSSProperties } from "react";

const LINKS = {
  comunidad: ["Quiénes somos", "Sacerdotes y profesionales", "Voluntariado"],
  servicios: ["Apoyo psicológico", "Hora Santa", "Visita al enfermo"],
  contacto: ["contacto@divinamisericordia.org", "Av. de la Misericordia 1146"],
};

export function Footer() {
  return (
    <footer style={st.footer}>
      <div style={st.inner}>
        <div>
          <Image
            src="/logo-circular.png"
            alt=""
            width={56}
            height={56}
            style={st.mark}
          />
          <p style={st.lema}>«Jesús, en Ti confío»</p>
        </div>
        <div>
          <span style={st.head}>La Comunidad</span>
          {LINKS.comunidad.map((l) => (
            <a key={l} href="#" style={st.link}>{l}</a>
          ))}
        </div>
        <div>
          <span style={st.head}>Servicios</span>
          {LINKS.servicios.map((l) => (
            <a key={l} href="#" style={st.link}>{l}</a>
          ))}
        </div>
        <div>
          <span style={st.head}>Contacto</span>
          {LINKS.contacto.map((l) => (
            <a key={l} href="#" style={st.link}>{l}</a>
          ))}
        </div>
      </div>
      <div style={st.rule} />
      <p style={st.base}>
        © Comunidad Católica Divina Misericordia · Una obra de fe, caridad y
        profesionalismo.
      </p>
    </footer>
  );
}

const st: Record<string, CSSProperties> = {
  footer: {
    background: "var(--marian-blue-deep)",
    color: "rgba(245,241,232,0.85)",
  },
  inner: {
    maxWidth: 1180,
    margin: "0 auto",
    padding: "64px 24px 24px",
    display: "grid",
    gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
    gap: 32,
  },
  mark: { borderRadius: "50%" },
  lema: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontSize: 18,
    color: "var(--liturgical-gold-soft)",
    margin: "12px 0 0",
  },
  head: {
    display: "block",
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 11,
    letterSpacing: ".16em",
    textTransform: "uppercase",
    color: "var(--mercy-white)",
    marginBottom: 16,
  },
  link: {
    display: "block",
    fontFamily: "var(--font-serif)",
    fontSize: 14,
    color: "rgba(245,241,232,0.7)",
    textDecoration: "none",
    padding: "4px 0",
  },
  rule: {
    maxWidth: 1180,
    margin: "24px auto 0",
    height: 1,
    background: "rgba(245,241,232,0.15)",
  },
  base: {
    maxWidth: 1180,
    margin: "0 auto",
    padding: "20px 24px 32px",
    fontFamily: "var(--font-ui)",
    fontSize: 12,
    color: "rgba(245,241,232,0.55)",
    letterSpacing: ".04em",
  },
};
