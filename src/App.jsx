import { useCallback, useEffect, useState } from "react";
import Hero from "./components/Hero";
import Overview from "./components/Overview";
import Problem from "./components/Problem";
import Concept from "./components/Concept";
import Philosophy from "./components/Philosophy";
import Architecture from "./components/Architecture";
import Missions from "./components/Missions";
import Comparison from "./components/Comparison";
import Info from "./components/Info";
import BottomNav from "./components/BottomNav";

export default function App() {
  const [active, setActive] = useState("home");

  const handleNavigate = useCallback((targetId) => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Scroll spy: highlight the bottom-nav group of the section in view.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("[data-nav]"));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.dataset.nav);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <main className="app__scroll">
        <Hero onNavigate={handleNavigate} />
        <Overview />
        <Problem />
        <Concept />
        <Philosophy />
        <Architecture />
        <Missions />
        <Comparison />
        <Info />
      </main>
      <BottomNav active={active} onNavigate={handleNavigate} />
    </div>
  );
}
