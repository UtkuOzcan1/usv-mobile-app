import Section from "./Section";
import Reveal from "./Reveal";
import { Wave } from "./Icons";
import styles from "./content.module.css";

const STATS = [
  { value: "Compact", label: "Portable platform" },
  { value: "Modular", label: "Swappable payloads" },
  { value: "Remote", label: "Operated from shore" },
];

export default function Overview() {
  return (
    <Section
      id="overview"
      nav="concept"
      eyebrow="Overview"
      title="Smart Water Surface Operations"
      intro="This project presents a compact unmanned surface vehicle concept for remote water surface missions. It is designed to reduce human risk, support data collection, and provide a flexible platform for inspection and monitoring."
    >
      <Reveal className="card-grid" delay={80} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {STATS.map((s) => (
          <div key={s.label} className="card" style={{ padding: "18px 14px", textAlign: "center" }}>
            <div className={styles.iconBadge} style={{ margin: "0 auto 10px" }}>
              <Wave />
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>{s.value}</div>
            <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
