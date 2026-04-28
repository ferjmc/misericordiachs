import type { CSSProperties } from "react";

interface Props {
  eyebrow: string;
  heading: string;
}

export function SectionHeader({ eyebrow, heading }: Props) {
  return (
    <div style={st.head}>
      <span style={st.bar} />
      <span style={st.eyebrow}>{eyebrow}</span>
      <h2 style={st.h2}>{heading}</h2>
    </div>
  );
}

const st: Record<string, CSSProperties> = {
  head: { marginBottom: 40 },
  bar: {
    display: "inline-block",
    width: 32,
    height: 2,
    background: "var(--liturgical-gold)",
    flexShrink: 0,
  },
  eyebrow: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 12,
    letterSpacing: ".16em",
    textTransform: "uppercase",
    color: "var(--marian-blue)",
    marginLeft: 12,
  },
  h2: {
    fontFamily: "var(--font-display)",
    fontWeight: 500,
    fontSize: 44,
    lineHeight: 1.1,
    color: "var(--marian-blue)",
    margin: "12px 0 0",
    maxWidth: 720,
    letterSpacing: "-.012em",
  },
};
