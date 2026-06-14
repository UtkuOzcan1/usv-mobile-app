import Section from "./Section";
import Reveal from "./Reveal";
import styles from "./content.module.css";

const ROWS = [
  { key: "Project Type", value: "Unmanned Surface Vehicle" },
  { key: "Focus Area", value: "Smart Water Surface Operations" },
  { key: "System Type", value: "Compact Modular Catamaran Platform" },
  {
    key: "Application Areas",
    value: "Inspection, Monitoring, Research, Remote Observation",
  },
];

export default function Info() {
  return (
    <Section
      id="info"
      nav="info"
      eyebrow="Project Information"
      title="Project Information"
    >
      <Reveal className={styles.infoList} delay={60}>
        {ROWS.map((r) => (
          <div key={r.key} className={styles.infoRow}>
            <span className={styles.infoKey}>{r.key}</span>
            <span className={styles.infoVal}>{r.value}</span>
          </div>
        ))}
      </Reveal>

      <Reveal className={styles.footer} delay={120}>
        <span className={styles.footerLogo}>
          <img className={styles.footerMark} src="/usv.svg" alt="" aria-hidden="true" />
          Compact USV
        </span>
        <div>
          An independent engineering product concept for smarter, safer water
          surface operations.
        </div>
        <div style={{ marginTop: 8, opacity: 0.7 }}>
          Designed as a modular catamaran platform · Concept presentation
        </div>
      </Reveal>
    </Section>
  );
}
