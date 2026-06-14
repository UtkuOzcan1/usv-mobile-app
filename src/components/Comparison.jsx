import Section from "./Section";
import Reveal from "./Reveal";
import { Check, Minus } from "./Icons";
import styles from "./content.module.css";

const TRADITIONAL = [
  "Requires onboard personnel",
  "Uses boats and fuel",
  "Higher field workload",
  "Increased safety risk",
  "Limited access in narrow areas",
];

const USV = [
  "Remotely operated",
  "Compact electric platform",
  "Repeatable mission capability",
  "Reduced human risk",
  "Better access to confined water zones",
];

export default function Comparison() {
  return (
    <Section
      id="comparison"
      nav="missions"
      eyebrow="Comparison"
      title="A Smarter Way to Operate on Water"
    >
      <div className={styles.compareGrid}>
        <Reveal className={`card ${styles.compareCard}`}>
          <div className={styles.compareHead}>
            <span className={`${styles.tag} ${styles["tag--muted"]}`}>Traditional</span>
            <h3>Water Surface Operations</h3>
          </div>
          <ul className={styles.compareList}>
            {TRADITIONAL.map((t) => (
              <li key={t} className={styles.compareItem}>
                <Minus className={styles.iconNeg} />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className={`card ${styles.compareCard} ${styles["compareCard--usv"]}`} delay={100}>
          <div className={styles.compareHead}>
            <span className={`${styles.tag} ${styles["tag--accent"]}`}>USV-Based</span>
            <h3>Operations</h3>
          </div>
          <ul className={styles.compareList}>
            {USV.map((t) => (
              <li key={t} className={styles.compareItem}>
                <Check className={styles.iconPos} />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
