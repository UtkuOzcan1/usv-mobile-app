import Section from "./Section";
import Reveal from "./Reveal";
import { Check } from "./Icons";
import styles from "./content.module.css";

const POINTS = [
  "Compact platform for small and medium-scale missions",
  "Modular structure for different payloads",
  "Suitable for inspection, monitoring, research, and observation",
  "Designed for stable and reliable water surface performance",
];

export default function Concept() {
  return (
    <Section
      id="concept"
      nav="concept"
      eyebrow="Product Concept"
      title="Compact. Modular. Mission-Ready."
      intro="The vehicle is designed as a compact and portable unmanned surface platform. Its modular structure allows different sensors and payloads to be integrated depending on the mission."
    >
      <div className={styles.points}>
        {POINTS.map((p, i) => (
          <Reveal key={p} className={styles.point} delay={i * 70}>
            <Check />
            <span>{p}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
