import type { CSSProperties } from "react";

export function QuoteBand() {
  return (
    <section style={st.band}>
      <div style={st.inner}>
        <span style={st.bar} />
        <p style={st.quote}>
          «Dile a las almas que de la fuente de Mi misericordia saquen las
          gracias únicamente con el recipiente de la confianza.»
        </p>
        <span style={st.source}>Diario de Santa Faustina · 1602</span>
      </div>
    </section>
  );
}

const st: Record<string, CSSProperties> = {
  band: {
    background: "var(--bg-3)",
    borderTop: "1px solid var(--border-subtle)",
    borderBottom: "1px solid var(--border-subtle)",
  },
  inner: {
    maxWidth: 880,
    margin: "0 auto",
    padding: "72px 24px",
    textAlign: "center",
  },
  bar: {
    display: "inline-block",
    width: 32,
    height: 2,
    background: "var(--liturgical-gold)",
  },
  quote: {
    fontFamily: "var(--font-display)",
    fontStyle: "italic",
    fontWeight: 500,
    fontSize: 36,
    lineHeight: 1.3,
    color: "var(--marian-blue)",
    margin: "20px 0 16px",
    letterSpacing: ".005em",
  },
  source: {
    fontFamily: "var(--font-ui)",
    fontSize: 12,
    letterSpacing: ".14em",
    textTransform: "uppercase",
    color: "var(--fg-3)",
  },
};
