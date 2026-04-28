import Image from "next/image";
import type { CSSProperties } from "react";

const NAV_LINKS = ["Quiénes somos", "Servicios", "Hora Santa", "Contacto"];

export function Header() {
  return (
    <header style={st.header}>
      <div style={st.inner}>
        <a href="#" style={st.brand}>
          <Image
            src="/logo-circular.png"
            alt="Logo Comunidad Católica Divina Misericordia"
            width={75}
            height={75}
            style={st.brandMark}
          />
          <div style={st.brandText}>
            <span style={st.brandLine1}>Comunidad Católica</span>
            <span style={st.brandLine2}>Divina Misericordia</span>
          </div>
        </a>
        <nav style={st.nav}>
          {NAV_LINKS.map((label) => (
            <a key={label} href="#" style={st.navLink}>
              {label}
            </a>
          ))}
          <a href="#donar" style={st.btnDonar}>
            Donar
          </a>
        </nav>
      </div>
    </header>
  );
}

const st: Record<string, CSSProperties> = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    background: "rgba(245,241,232,0.55)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid var(--border-subtle)",
  },
  inner: {
    maxWidth: 1180,
    margin: "0 auto",
    padding: "2px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    textDecoration: "none",
  },
  brandMark: { borderRadius: "50%" },
  brandText: {
    display: "flex",
    flexDirection: "column",
    lineHeight: 1.2,
    gap: 2,
  },
  brandLine1: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 11,
    letterSpacing: ".16em",
    textTransform: "uppercase",
    color: "var(--fg-3)",
  },
  brandLine2: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: 18,
    color: "var(--marian-blue)",
    letterSpacing: "-.005em",
  },
  nav: { display: "flex", alignItems: "center", gap: 28 },
  navLink: {
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    fontSize: 14,
    color: "var(--fg-1)",
    textDecoration: "none",
  },
  btnDonar: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    fontSize: 13,
    padding: "8px 16px",
    background: "var(--sacred-red)",
    color: "var(--mercy-white)",
    borderRadius: 4,
    textDecoration: "none",
    display: "inline-block",
  },
};
