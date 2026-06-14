import Section from "./Section";
import Reveal from "./Reveal";
import styles from "./Architecture.module.css";

const FLOW = [
  { label: "Operator Remote Controller", sub: "Shore-side control" },
  { label: "Communication Module", sub: "Wireless link" },
  { label: "Main Control Board", sub: "Onboard compute" },
  { label: "Motor Drivers", sub: "Thrust control" },
];

const MOTORS = ["Left Motor", "Right Motor"];
const SENSORS = ["GPS", "IMU", "Camera", "Payload Sensors"];

export default function Architecture() {
  return (
    <Section
      id="system"
      nav="system"
      eyebrow="System Architecture"
      title="Integrated Mechatronic Architecture"
      intro="The system combines mechanical design, propulsion, electronics, control, communication, and sensor integration into a single mission-oriented platform."
    >
      <Reveal className={styles.diagram} delay={80}>
        <div className={styles.flow}>
          {FLOW.map((node, i) => (
            <div key={node.label} className={styles.nodeWrap}>
              <div className={styles.node}>
                <span className={styles.nodeStep}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.nodeLabel}>{node.label}</span>
                <span className={styles.nodeSub}>{node.sub}</span>
              </div>
              <span className={styles.connector} aria-hidden="true" />
            </div>
          ))}

          <div className={styles.motors}>
            {MOTORS.map((m) => (
              <div key={m} className={`${styles.node} ${styles.motorNode}`}>
                <span className={styles.nodeLabel}>{m}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className={styles.sensors} delay={140}>
        <span className={styles.sensorsTitle}>Sensor Inputs</span>
        <div className={styles.sensorGrid}>
          {SENSORS.map((s) => (
            <span key={s} className={styles.sensor}>
              <span className="dot" />
              {s}
            </span>
          ))}
        </div>
        <p className={styles.sensorNote}>
          Sensor data feeds directly into the Main Control Board for navigation,
          stabilization, and mission payload processing.
        </p>
      </Reveal>
    </Section>
  );
}
