import Section from "./Section";
import Reveal from "./Reveal";
import { Shield, Coins, Leaf } from "./Icons";
import styles from "./content.module.css";

const CARDS = [
  {
    Icon: Shield,
    title: "Human Risk",
    text: "Manual operations can expose people to unsafe and unpredictable water conditions.",
  },
  {
    Icon: Coins,
    title: "High Cost",
    text: "Traditional inspections require boats, fuel, personnel, and repeated field operations.",
  },
  {
    Icon: Leaf,
    title: "Environmental Impact",
    text: "Fuel-powered operations may increase emissions, noise, and disturbance to aquatic environments.",
  },
];

export default function Problem() {
  return (
    <Section
      id="problem"
      nav="concept"
      eyebrow="Problem · Motivation"
      title="Why This System Matters"
    >
      <div className="card-grid">
        {CARDS.map((c, i) => (
          <Reveal key={c.title} className="card" delay={i * 90}>
            <span className={styles.index}>0{i + 1}</span>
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
