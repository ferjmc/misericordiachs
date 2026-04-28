import type { CSSProperties } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface Event {
  dow: string;
  day: string;
  title: string;
  sub: string;
  live?: boolean;
}

const EVENTS: Event[] = [
  { dow: "VIE", day: "11", title: "Hora Santa", sub: "7:00 PM · Capilla", live: true },
  { dow: "DOM", day: "13", title: "Coronilla por los enfermos", sub: "3:00 PM · Transmisión" },
  { dow: "MIÉ", day: "16", title: "Charla: Duelo y esperanza", sub: "7:00 PM · Salón parroquial" },
];

export function EventList() {
  return (
    <section id="hora-santa" style={st.section}>
      <SectionHeader
        eyebrow="Próximos encuentros"
        heading="Camina con nosotros esta semana."
      />
      <div style={st.list}>
        {EVENTS.map((ev, i) => (
          <div key={i} style={st.row}>
            <div style={st.date}>
              <span style={st.dow}>{ev.dow}</span>
              <span style={st.day}>{ev.day}</span>
            </div>
            <div>
              <h4 style={st.title}>{ev.title}</h4>
              <span style={st.meta}>{ev.sub}</span>
            </div>
            {ev.live ? (
              <span style={st.badgeLive}>● En vivo</span>
            ) : (
              <a href="#" style={st.link}>Detalle →</a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const st: Record<string, CSSProperties> = {
  section: { maxWidth: 1180, margin: "0 auto", padding: "88px 24px" },
  list: {
    display: "flex",
    flexDirection: "column",
    borderTop: "1px solid var(--border-subtle)",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "90px 1fr auto",
    alignItems: "center",
    gap: 24,
    padding: "24px 8px",
    borderBottom: "1px solid var(--border-subtle)",
  },
  date: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    borderRight: "1px solid var(--border-subtle)",
    paddingRight: 18,
  },
  dow: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 11,
    letterSpacing: ".14em",
    color: "var(--sacred-red)",
  },
  day: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 36,
    lineHeight: 1,
    color: "var(--marian-blue)",
  },
  title: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: 22,
    color: "var(--ink)",
    margin: "0 0 4px",
  },
  meta: {
    fontFamily: "var(--font-ui)",
    fontSize: 13,
    color: "var(--fg-3)",
    letterSpacing: ".04em",
  },
  link: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 13,
    color: "var(--marian-blue)",
    textDecoration: "none",
  },
  badgeLive: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 11,
    letterSpacing: ".14em",
    textTransform: "uppercase",
    padding: "5px 10px",
    borderRadius: 2,
    background: "var(--sacred-red)",
    color: "var(--mercy-white)",
  },
};
