import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// "BEYOND DESIGN INTO PURE ........ experience." — last word slides next to the rest on scroll
export default function TopMarquee() {
  const root = useRef(null);
  const last = useRef(null);
  const prev = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const gap = parseFloat(getComputedStyle(root.current.querySelector(".gap-container")).gap);
      const a = last.current.getBoundingClientRect();
      const b = prev.current.getBoundingClientRect();
      const dist = a.left - (b.right + gap);
      gsap.fromTo(last.current, { x: 0 },
        { x: -dist, ease: "power3.inOut", duration: 1.2,
          scrollTrigger: { trigger: root.current, start: "top bottom", once: true, toggleActions: "play none none none" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="md:px-[1.6em] px-[1em] pt-[1.25em] pb-[1em] flex justify-between items-center bg-[#0D0D0D] text-white">
      <div className="flex md:gap-[4.7em] gap-[0.6em] font-[dmsanssemibold] gap-container">
        {["beyond", "design", "into", "pure"].map((w, i) => (
          <p key={i} ref={i === 3 ? prev : null} className="md:text-[1.2em] text-[1em] uppercase">{w}</p>
        ))}
      </div>
      <p ref={last} className="md:text-[1.2em] text-[1em] text-base uppercase font-[dmmonoitalic] pl-[1em] md:pl-0">experience.</p>
    </div>
  );
}
