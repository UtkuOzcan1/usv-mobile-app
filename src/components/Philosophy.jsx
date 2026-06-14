import Section from "./Section";
import Reveal from "./Reveal";
import { Stability, Simplicity, Modularity } from "./Icons";
import styles from "./content.module.css";

const CARDS = [
  {
    Icon: Stability,
    title: "Stability",
    text: "A catamaran hull provides balanced operation on water, supporting camera and sensor-based missions with improved stability.",
  },
  {
    Icon: Simplicity,
    title: "Simplicity",
    text: "A dual-motor layout enables differential thrust control without requiring a complex rudder mechanism.",
  },
  {
    Icon: Modularity,
    title: "Modularity",
    text: "The platform can be adapted with different sensors, payloads, and mission modules for various operational needs.",
  },
];

export default function Philosophy() {
  return (
    <Section
      id="philosophy"
      nav="concept"
      eyebrow="Design Philosophy"
      title="Built on Three Core Principles"
    >
      <div className="card-grid">
        {CARDS.map((c, i) => (
          <Reveal key={c.title} className="card" delay={i * 90}>
            <div className={styles.iconBadge}>
              <c.Icon />
            </div>
            <h3 className={styles.cardTitle}>{c.title}</h3>
            <p className={styles.cardText}>{c.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
