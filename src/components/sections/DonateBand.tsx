import type { CSSProperties } from "react";

export function DonateBand() {
  return (
    <section id="donar" style={st.band}>
      <div style={st.inner}>
        <div>
          <span style={st.eyebrow}>Sostén la obra</span>
          <h2 style={st.heading}>Tu ofrenda sostiene cada hora de escucha.</h2>
          <p style={st.lede}>
            Cada visita al hospital, cada Coronilla rezada por quien no puede
            pedirla, comienza con una mano abierta.
          </p>
        </div>
        <div style={st.actions}>
          <a href="#" style={st.btnDonate}>Hacer una donación</a>
          <a href="#" style={st.linkMore}>Conoce las obras de este mes →</a>
        </div>
      </div>
    </section>
  );
}

const st: Record<string, CSSProperties> = {
  band: {
    background: "var(--marian-blue)",
    color: "var(--mercy-white)",
  },
  inner: {
    maxWidth: 1180,
    margin: "0 auto",
    padding: "72px 24px",
    display: "grid",
    gridTemplateColumns: "1.4fr 1fr",
    gap: 48,
    alignItems: "center",
  },
  eyebrow: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 12,
    letterSpacing: ".16em",
    textTransform: "uppercase",
    color: "var(--liturgical-gold-soft)",
  },
  heading: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 40,
    lineHeight: 1.15,
    color: "var(--mercy-white)",
    margin: "10px 0 12px",
    letterSpacing: "-.012em",
  },
  lede: {
    fontFamily: "var(--font-serif)",
    fontSize: 17,
    lineHeight: 1.6,
    color: "rgba(245,241,232,0.85)",
    margin: 0,
  },
  actions: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 14,
  },
  btnDonate: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 15,
    padding: "14px 24px",
    background: "var(--sacred-red)",
    color: "var(--mercy-white)",
    borderRadius: 4,
    textDecoration: "none",
    display: "inline-block",
  },
  linkMore: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 14,
    color: "var(--liturgical-gold-soft)",
    textDecoration: "none",
  },
};
