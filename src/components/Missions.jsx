import Section from "./Section";
import Reveal from "./Reveal";
import { Wave, Anchor, Book, Eye } from "./Icons";
import styles from "./content.module.css";

const CARDS = [
  {
    Icon: Wave,
    title: "Environmental Monitoring",
    text: "Supports water surface observation and environmental data collection missions.",
  },
  {
    Icon: Anchor,
    title: "Harbor & Marina Inspection",
    text: "Enables remote inspection in narrow, crowded, or hard-to-access water areas.",
  },
  {
    Icon: Book,
    title: "Research & Education",
    text: "Provides a flexible platform for academic studies, prototyping, and engineering education.",
  },
  {
    Icon: Eye,
    title: "Remote Observation",
    text: "Allows safer monitoring without requiring direct human presence on the water.",
  },
];

export default function Missions() {
  return (
    <Section
      id="missions"
      nav="missions"
      eyebrow="Mission Capabilities"
      title="Designed for Real Water Surface Missions"
    >
      <div className="card-grid">
        {CARDS.map((c, i) => (
          <Reveal key={c.title} className={`card ${styles.missionCard}`} delay={i * 80}>
            <div className={styles.iconBadge}>
              <c.Icon />
            </div>
            <div className={styles.missionBody}>
              <h3 className={styles.cardTitle} style={{ marginTop: 0 }}>
                {c.title}
              </h3>
              <p className={styles.cardText}>{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
