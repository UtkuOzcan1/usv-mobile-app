import { HomeIcon, ConceptIcon, SystemIcon, MissionIcon, InfoIcon } from "./Icons";
import styles from "./BottomNav.module.css";

const ITEMS = [
  { id: "home", label: "Home", target: "home", Icon: HomeIcon },
  { id: "concept", label: "Concept", target: "overview", Icon: ConceptIcon },
  { id: "system", label: "System", target: "system", Icon: SystemIcon },
  { id: "missions", label: "Missions", target: "missions", Icon: MissionIcon },
  { id: "info", label: "Info", target: "info", Icon: InfoIcon },
];

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className={styles.nav} aria-label="Primary">
      <div className={styles.bar}>
        {ITEMS.map(({ id, label, target, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              className={`${styles.item} ${isActive ? styles.active : ""}`}
              onClick={() => onNavigate(target)}
              aria-current={isActive ? "page" : undefined}
            >
              <span className={styles.iconWrap}>
                <Icon width={22} height={22} />
              </span>
              <span className={styles.label}>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
