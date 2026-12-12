import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// Big uppercase heading with animated top/bottom rules and char-by-char reveal
export default function SectionHeading({ texts = [], className = "", as: Tag = "h2" }) {
  const wrap = useRef(null);
  const top = useRef(null);
  const bottom = useRef(null);

  useLayoutEffect(() => {
    gsap.fromTo([top.current, bottom.current],
      { scaleX: 0, transformOrigin: "right center" },
      { scaleX: 1, duration: 1, ease: "power3.inOut", delay: 0.3,
        scrollTrigger: { trigger: wrap.current, start: "top 100%", once: true } });

    const tl = gsap.timeline({ scrollTrigger: { trigger: wrap.current, start: "top 100%", once: true }, delay: 0.6 });
    wrap.current.querySelectorAll(".line").forEach((line, i) => {
      tl.fromTo(line.querySelectorAll(".char"), { yPercent: 120 },
        { yPercent: 0, duration: 0.8, ease: "power3.out", stagger: 0.03, clearProps: "transform" },
        i === 0 ? 0 : ">0.001");
    });
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="relative py-[1.4em]">
      <div ref={top} className="absolute top-0 left-0 h-px w-full bg-zinc-800 origin-right" />
      <div ref={wrap} className={`md:px-[2em] px-[1em] flex ${texts.length > 1 ? "justify-between" : "justify-center"} items-center gap-10`}>
        {texts.map((t, i) => {
          const El = i === 0 ? Tag : "span"; // only the first text is a real heading; "01", "02"… are decorative
          return (
          <El key={i} aria-hidden={i === 0 ? undefined : true} className={`line ${className} ${i === 0 ? "font-[dmsanssemibold]" : "font-[dmmonoitalic] text-base"} uppercase leading-none flex overflow-hidden`}>
            {t.split("").map((c, j) => (
              <span key={j} className="char inline-block overflow-hidden" style={{ display: "inline-block" }}>
                {c === " " ? "\u00A0" : c}
              </span>
            ))}
          </El>
          );
        })}
      </div>
      <div ref={bottom} className="absolute bottom-0 left-0 h-px w-full bg-zinc-800 origin-right" />
    </div>
  );
}
