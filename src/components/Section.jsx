import Reveal from "./Reveal";

/**
 * Standard section shell: anchor id, eyebrow label, title and optional intro.
 * `data-nav` maps the section to its bottom-nav group for the scroll spy.
 */
export default function Section({ id, nav, eyebrow, title, intro, children }) {
  return (
    <section id={id} data-nav={nav} className="section">
      <Reveal>
        {eyebrow && <span className="section__eyebrow">{eyebrow}</span>}
        <h2 className="section__title">{title}</h2>
        {intro && <p className="section__intro">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}
