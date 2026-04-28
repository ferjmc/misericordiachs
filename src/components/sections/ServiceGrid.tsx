import type { CSSProperties } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const SERVICES = [
  {
    eyebrow: "Apoyo psicológico",
    title: "Acompañamiento clínico",
    body: "Atención profesional con formación de fe. Citas presenciales y en línea.",
  },
  {
    eyebrow: "Vida espiritual",
    title: "Hora Santa y Coronilla",
    body: "Adoración al Santísimo cada viernes. Transmisión en vivo desde la capilla.",
  },
  {
    eyebrow: "Caridad",
    title: "Obras de misericordia",
    body: "Visitamos al enfermo, al encarcelado y a la familia que lo necesita.",
  },
];

export function ServiceGrid() {
  return (
    <section id="servicios" style={st.section}>
      <SectionHeader
        eyebrow="Servicios"
        heading="Tres caminos para encontrarte con Cristo."
      />
      <div style={st.grid}>
        {SERVICES.map((item) => (
          <article key={item.title} style={st.card}>
            <span style={st.cardEyebrow}>{item.eyebrow}</span>
            <h3 style={st.cardTitle}>{item.title}</h3>
            <p style={st.cardBody}>{item.body}</p>
            <a href="#" style={st.cardLink}>
              Saber más →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

const st: Record<string, CSSProperties> = {
  section: { maxWidth: 1180, margin: "0 auto", padding: "88px 24px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 },
  card: {
    background: "var(--paper)",
    border: "1px solid var(--border-subtle)",
    borderRadius: 4,
    padding: 28,
    boxShadow: "inset 0 2px 0 var(--liturgical-gold)",
  },
  cardEyebrow: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 11,
    letterSpacing: ".14em",
    textTransform: "uppercase",
    color: "var(--marian-blue)",
  },
  cardTitle: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: 26,
    lineHeight: 1.15,
    color: "var(--ink)",
    margin: "12px 0 10px",
  },
  cardBody: {
    fontFamily: "var(--font-serif)",
    fontSize: 15,
    lineHeight: 1.65,
    color: "var(--fg-2)",
    margin: "0 0 14px",
  },
  cardLink: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 14,
    color: "var(--marian-blue)",
    textDecoration: "none",
  },
};
