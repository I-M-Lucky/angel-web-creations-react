import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function RevealText({ children, delay = 0, duration = 1.2, ease = "power4.out", stagger = 0.12, className = "" }) {
  const refs = useRef([]);
  const add = (el) => { if (el && !refs.current.includes(el)) refs.current.push(el); };

  useEffect(() => {
    if (!refs.current.length) return;
    gsap.fromTo(refs.current,
      { yPercent: 100, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
      { yPercent: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration, ease, delay, stagger });
  }, [delay, duration, ease, stagger]);

  const items = Array.isArray(children) ? children : [children];
  return (
    <div className={`overflow-hidden flex flex-col ${className}`}>
      {items.map((c, i) => <div key={i} ref={add} className="overflow-hidden inline-block">{c}</div>)}
    </div>
  );
}
