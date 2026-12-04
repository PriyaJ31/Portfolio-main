import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./effects/motion";
import '../styles/Timeline.css';

// How far down the screen the spark sits while scrolling
const SPARK_POSITION = 0.65;

// Follows the scroll position: how far the line has filled and which dots are lit
const useScrollGlow = (listRef) => {
  const [glow, setGlow] = useState({ top: 0, height: 0, lit: 0, moving: false });

  useEffect(() => {
    const list = listRef.current;
    const update = () => {
      const box = list.getBoundingClientRect();
      const dotOffset = parseFloat(getComputedStyle(list).getPropertyValue("--dot")) || 0;
      const dots = [...list.children].map((item) => item.getBoundingClientRect().top - box.top + dotOffset);
      const mark = prefersReducedMotion() ? Infinity : window.innerHeight * SPARK_POSITION - box.top;
      const first = dots[0];
      const end = dots[dots.length - 1];
      const height = Math.min(Math.max(mark, first), end) - first;
      setGlow({
        top: first,
        height,
        lit: dots.filter((dot) => dot <= mark).length,
        moving: mark > first && mark < end,
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [listRef]);

  return glow;
};

// Cards on a vertical line, used by the Experience and Education sections
export const Timeline = ({ items }) => {
  const listRef = useRef(null);
  const glow = useScrollGlow(listRef);

  return (
    <div className="timeline-wrap">
      <ol className="timeline" ref={listRef}>
        {items.map((item, index) => (
          <li key={item.title} className={`timeline-item ${index < glow.lit ? "lit" : ""}`}>
            <div className="timeline-card">
              <div className="timeline-logo" style={{ background: item.logoBackground }}>
                {item.logo
                  ? <img src={item.logo} alt={`${item.subtitle} logo`} />
                  : <span aria-hidden="true">{item.subtitle}</span>}
              </div>
              <div className="timeline-info">
                <h5>{item.title}</h5>
                <p className="timeline-subtitle">{item.subtitle}</p>
                {item.note && <p className="timeline-note">{item.note}</p>}
              </div>
              <span className="timeline-date">{item.date}</span>
            </div>
          </li>
        ))}
      </ol>
      <span
        className={`timeline-glow ${glow.moving ? "moving" : ""}`}
        style={{ top: glow.top, height: glow.height }}
        aria-hidden="true"
      />
    </div>
  );
};
