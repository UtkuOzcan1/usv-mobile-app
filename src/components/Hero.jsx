import Reveal from "./Reveal";
import USVVisual from "./USVVisual";
import { ArrowRight, MissionIcon } from "./Icons";
import styles from "./Hero.module.css";

export default function Hero({ onNavigate }) {
  return (
    <header id="home" data-nav="home" className={styles.hero}>
      <div className={styles.aurora} aria-hidden="true" />

      <Reveal className={styles.badge} delay={60}>
        <span className="chip">
          <span className="dot" />
          Independent USV Concept
        </span>
      </Reveal>

      <Reveal className={styles.visualWrap} delay={120}>
        <USVVisual className={styles.visual} />
      </Reveal>

      <Reveal as="h1" className={styles.title} delay={180}>
        Compact Unmanned <span className={styles.accent}>Surface Vehicle</span>
      </Reveal>

      <Reveal as="p" className={styles.subtitle} delay={240}>
        A modular catamaran-based platform designed for safer, smarter, and more
        flexible water surface operations.
      </Reveal>

      <Reveal as="p" className={styles.support} delay={300}>
        Engineered for inspection, monitoring, research, and remote observation
        missions, this unmanned surface vehicle combines stable hull design,
        dual-motor maneuvering, and modular sensor integration in a compact
        platform.
      </Reveal>

      <Reveal className={styles.actions} delay={360}>
        <button className="btn btn--primary" onClick={() => onNavigate("system")}>
          Explore System
          <ArrowRight />
        </button>
        <button className="btn btn--ghost" onClick={() => onNavigate("missions")}>
          <MissionIcon width={18} height={18} />
          View Missions
        </button>
      </Reveal>

      <Reveal className={styles.scrollHint} delay={460}>
        <span className={styles.mouse} aria-hidden="true">
          <span />
        </span>
        Scroll to explore
      </Reveal>
    </header>
  );
}
