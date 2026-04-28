import Image from "next/image";
import type { CSSProperties } from "react";

export function Hero() {
  return (
    <section style={st.hero}>
      <Image
        src="/jesus-misericordioso.jpeg"
        alt=""
        fill
        style={{ objectFit: "cover", objectPosition: "50% 10%" }}
        sizes="100vw"
        priority
      />
      <div style={st.overlay} />
      <div style={st.content}>
        <span style={st.eyebrow}>
          <span style={st.bar} />
          Misericordia · Esperanza · Confianza
        </span>
        <h1 style={st.title}>Jesús, en Ti confío.</h1>
        <p style={st.lede}>
          Te acompañamos en el camino — con la luz del Evangelio y el rigor
          del cuidado profesional.
        </p>
        <div style={st.ctas}>
          <a href="#servicios" style={st.btnPrimary}>
            Conoce nuestros servicios
          </a>
          <a href="#hora-santa" style={st.btnOutline}>
            Únete a la Hora Santa
          </a>
        </div>
      </div>
    </section>
  );
}

const st: Record<string, CSSProperties> = {
  hero: {
    position: "relative",
    minHeight: 560,
    display: "flex",
    alignItems: "flex-end",
    overflow: "hidden",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(27,42,107,0.15) 0%, rgba(27,42,107,0.55) 60%, rgba(18,28,74,0.92) 100%)",
  },
  content: {
    position: "relative",
    maxWidth: 1180,
    margin: "0 auto",
    padding: "120px 24px 80px",
    width: "100%",
  },
  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 12,
    fontFamily: "var(--font-ui)",
    fontSize: 12,
    letterSpacing: ".16em",
    textTransform: "uppercase",
    color: "rgba(245,241,232,0.92)",
    fontWeight: 600,
  },
  bar: {
    display: "inline-block",
    width: 32,
    height: 2,
    background: "var(--liturgical-gold)",
    flexShrink: 0,
  },
  title: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontWeight: 500,
    fontSize: 88,
    lineHeight: 1,
    letterSpacing: "-.02em",
    color: "var(--mercy-white)",
    margin: "18px 0 16px",
    textShadow: "0 2px 16px rgba(0,0,0,.35)",
  },
  lede: {
    fontFamily: "var(--font-serif)",
    fontSize: 20,
    lineHeight: 1.5,
    color: "rgba(245,241,232,0.92)",
    maxWidth: 560,
    margin: "0 0 28px",
  },
  ctas: { display: "flex", gap: 12, flexWrap: "wrap" },
  btnPrimary: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 15,
    padding: "14px 24px",
    background: "var(--mercy-white)",
    color: "var(--marian-blue)",
    borderRadius: 4,
    boxShadow: "inset 0 2px 0 var(--liturgical-gold)",
    textDecoration: "none",
    display: "inline-block",
  },
  btnOutline: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 15,
    padding: "13px 24px",
    background: "transparent",
    color: "var(--mercy-white)",
    border: "1px solid rgba(245,241,232,0.7)",
    borderRadius: 4,
    textDecoration: "none",
    display: "inline-block",
  },
};
