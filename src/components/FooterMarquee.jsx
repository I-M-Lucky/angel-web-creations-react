import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function FooterMarquee() {
  const track = useRef(null);
  useEffect(() => {
    gsap.set(track.current, { xPercent: 0 });
    const t = gsap.to(track.current, {
      xPercent: -50, duration: 24, ease: "none", repeat: -1,
      modifiers: { xPercent: gsap.utils.wrap(-50, 0) },
    });
    return () => t.kill();
  }, []);

  const base = "uppercase md:text-[8.25em] text-[2.5em] text-nowrap";
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div ref={track} className="flex gap-[3em] font-[dmsanssemibold]" style={{ width: "max-content" }}>
        {[0, 1, 2, 3].map((i) => (
          <p key={i} aria-hidden="true" className={`${base} ${i % 2 ? "font-[dmmonoitalic]" : ""}`}>Angel Web Creations</p>
        ))}
      </div>
    </div>
  );
}
