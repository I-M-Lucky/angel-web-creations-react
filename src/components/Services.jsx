import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "./SectionHeading";
gsap.registerPlugin(ScrollTrigger);

const services = [
  { number: "01", title: "SEO WEBSITES", items: ["Semantic, search-ready code", "Technical SEO & audits", "Structured data & schema", "Core Web Vitals tuning", "Keyword & content structure", "Analytics setup"] },
  { number: "02", title: "FULL STACK WEB APPS", items: ["React front ends", "APIs & databases", "Auth & user accounts", "Admin dashboards", "AI-powered features"] },
  { number: "03", title: "BROWSER EXTENSIONS", items: ["Chrome & Chromium extensions", "Popup & side-panel interfaces", "Page tools & automation", "Store-ready packaging"] },
  { number: "04", title: "3D & SCROLL EXPERIENCES", items: ["Scroll-driven storytelling", "Three.js scenes", "GSAP animation", "Smooth, fast performance"] },
  { number: "05", title: "DESIGN & BRANDING", items: ["UI/UX design", "Responsive layouts", "Brand identity", "Logos & style guides"] },
];

export default function Services() {
  const root = useRef(null);
  const cols = useRef([]);
  const [active, setActive] = useState(0);

  const animate = (idx, dur = 0.8) => {
    const desktop = window.innerWidth >= 768;
    cols.current.forEach((col, i) => {
      if (!col) return;
      const ul = col.querySelector("ul");
      const title = col.querySelector(".straight-title");
      const on = i === idx;
      if (desktop) {
        gsap.to(col, { width: on ? "44vw" : "11vw", padding: on ? "0em" : "0 2em", duration: dur, ease: "power3.out" });
        gsap.to(ul, on ? { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.2, ease: "power3.out" } : { autoAlpha: 0, y: 20, duration: 0.4, ease: "power3.in" });
        gsap.to(title, on ? { autoAlpha: 1, rotate: 0, duration: 0.6, ease: "power3.out" } : { autoAlpha: 0, duration: 0.4, ease: "power3.in" });
      } else {
        gsap.to(col, { height: on ? "auto" : "5.5em", duration: dur, ease: "power3.out" });
        gsap.to(title, on ? { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.1, ease: "power3.out" } : { autoAlpha: 0, y: 10, duration: 0.4, ease: "power3.in" });
        gsap.to(ul, on ? { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.2, ease: "power3.out" } : { autoAlpha: 0, y: 20, duration: 0.4, ease: "power3.in" });
      }
    });
  };

  useEffect(() => {
    const mm = gsap.matchMedia(root);

    mm.add("(min-width: 768px)", () => {
      const handlers = cols.current.map((el, i) => {
        const h = () => setActive(i);
        el.addEventListener("mouseenter", h);
        return { el, h };
      });
      const wrap = root.current;
      const leave = () => setActive(0);
      wrap.addEventListener("mouseleave", leave);
      animate(0, 0);
      return () => {
        handlers.forEach(({ el, h }) => el.removeEventListener("mouseenter", h));
        wrap.removeEventListener("mouseleave", leave);
      };
    });

    mm.add("(max-width: 767px)", () => {
      cols.current.forEach((col) => {
        gsap.set(col, { height: "5.5em" });
        gsap.set([col.querySelector("ul"), col.querySelector(".straight-title")], { autoAlpha: 0, y: 10 });
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current, pin: true, scrub: 0.2,
          snap: { snapTo: "labels", duration: 0.4, ease: "power1.inOut" },
          start: "top top", end: `+=${cols.current.length * 500}`,
        },
      });
      cols.current.forEach((col, i) => {
        const parts = [col.querySelector("ul"), col.querySelector(".straight-title")];
        if (i === 0) {
          tl.to(col, { height: "auto", ease: "power2.inOut" }, "step-0");
          tl.to(parts, { autoAlpha: 1, y: 0, ease: "power2.inOut" }, "step-0");
        }
        if (i < cols.current.length - 1) {
          const next = cols.current[i + 1];
          const nextParts = [next.querySelector("ul"), next.querySelector(".straight-title")];
          tl.to({}, { duration: 0.25 })
            .to(col, { height: "5.5em", ease: "power2.inOut" }, `step-${i + 1}`)
            .to(parts, { autoAlpha: 0, y: 10, ease: "power2.inOut" }, `step-${i + 1}`)
            .to(next, { height: "auto", ease: "power2.inOut" }, `step-${i + 1}`)
            .to(nextParts, { autoAlpha: 1, y: 0, ease: "power2.inOut" }, `step-${i + 1}`);
        }
      });
      return () => { tl.scrollTrigger?.kill(); tl.kill(); };
    });

    return () => mm.revert();
  }, []);

  useEffect(() => { if (active !== null) animate(active); }, [active]);

  return (
    <section ref={root} id="services" aria-label="Services" className="overflow-hidden h-screen flex flex-col bg-[#0D0D0D] text-white">
      <SectionHeading texts={["services", "03"]} className="md:text-[9.5em] text-[2.5em]" />
      <div className="flex justify-between md:h-1/4 px-[1em] md:px-0 py-[1.25em] md:py-0 font-[dmmonoregular] border-y border-zinc-800">
        <div className="md:w-1/2 w-1/2 md:border-r border-zinc-800 flex items-center md:justify-center">
          <p className="uppercase text-[1.6em]">what we</p>
        </div>
        <div className="md:w-1/2 w-1/2 flex items-center md:justify-center justify-end">
          <p className="uppercase text-[1.6em]">build</p>
        </div>
      </div>
      <div className="flex justify-center grow">
        <div className="flex flex-col md:flex-row md:flex-nowrap w-full md:w-auto border-t md:border-t-0 md:border-l border-zinc-800">
          {services.map((s, i) => (
            <div key={i} ref={(el) => (cols.current[i] = el)}
                 className="shrink-0 w-full relative flex flex-col font-[dmmonoregular] border-b md:border-b-0 md:border-r border-zinc-800 cursor-pointer overflow-hidden">
              <div className="px-[2em] pt-[1.7em] pb-[1.1em]">
                <div className="text-[1.8em] mb-3 font-bold leading-none text-base">{s.number}</div>
                <h3 className="straight-title leading-none uppercase text-[1.7em] opacity-0 pointer-events-none text-nowrap">{s.title}</h3>
              </div>
              <ul className="space-y-2 text-[0.95em] opacity-0 translate-y-5 border-t border-zinc-800 px-[2em] py-[1.1em]">
                {s.items.map((it, j) => (
                  <li key={j} className="uppercase text-[1em] tracking-wide flex items-center gap-2 text-nowrap">
                    <div className="h-1.5 aspect-square bg-base mb-0.5" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
