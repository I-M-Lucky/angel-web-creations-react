import { useEffect, useRef } from "react";
import gsap from "gsap";

const TITLE = "ANGEL WEB CREATIONS";

// Loading screen: the angel mark "fills" with light as the counter climbs to 100,
// the name rises in letter by letter, then the navy curtain splits open to reveal the site.
//  onReveal  -> fired as the curtain starts opening (mount the page underneath)
//  onDone    -> fired when the curtain is gone (unmount the loader)
export default function Loader({ onReveal, onDone }) {
  const root = useRef(null);
  const fill = useRef(null);
  const glow = useRef(null);
  const count = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const state = { p: 0 };
      const chars = root.current.querySelectorAll(".ld-char");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const fillTime = reduce ? 0.8 : 2.1;

      gsap.set(fill.current, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(chars, { yPercent: 115 });
      gsap.set(".ld-tag", { opacity: 0, y: 12 });
      gsap.set(".ld-mark", { opacity: 0, scale: 0.88 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(".ld-mark", { opacity: 1, scale: 1, duration: 0.8 }, 0)
        .to(chars, { yPercent: 0, duration: 0.8, stagger: 0.035 }, 0.25)
        .to(".ld-tag", { opacity: 1, y: 0, duration: 0.7 }, 0.9)
        // light fills the angel from the bottom up while the counter runs
        .to(state, {
          p: 1, duration: fillTime, ease: "power2.inOut",
          onUpdate: () => {
            if (!fill.current || !count.current || !bar.current || !glow.current) return; // loader already unmounted
            const v = state.p;
            fill.current.style.clipPath = `inset(${(1 - v) * 100}% 0% 0% 0%)`;
            count.current.textContent = String(Math.round(v * 100)).padStart(3, "0");
            bar.current.style.transform = `scaleX(${v})`;
            glow.current.style.opacity = String(0.15 + v * 0.55);
          },
        }, 0.2)
        // wings "breathe" once it is full
        .to(".ld-mark", { scale: 1.06, duration: 0.35, ease: "power2.out" })
        .to(".ld-mark", { scale: 1, duration: 0.35, ease: "power2.inOut" })
        // exit: content lifts away, curtain splits and the page appears underneath
        .add(() => onReveal?.(), ">-0.1")
        .to(".ld-content", { opacity: 0, y: -30, scale: 1.05, duration: 0.5, ease: "power2.in" }, "<")
        .to(".ld-top", { yPercent: -100, duration: 1, ease: "power4.inOut" }, "<0.1")
        .to(".ld-bottom", { yPercent: 100, duration: 1, ease: "power4.inOut" }, "<")
        .add(() => onDone?.());
    }, root);
    return () => ctx.revert();
  }, [onReveal, onDone]);

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden" role="status" aria-label="Loading Angel Web Creations">
      {/* curtain halves */}
      <div className="ld-top absolute top-0 left-0 w-full h-1/2 bg-angel" />
      <div className="ld-bottom absolute bottom-0 left-0 w-full h-1/2 bg-angel" />
      <div className="noiseoverlay absolute inset-0 bg-[url('/svg/noiseoverlay.svg')] bg-cover bg-center pointer-events-none opacity-50" />

      <div className="ld-content relative h-full w-full flex flex-col items-center justify-center gap-7 text-white px-6">
        {/* angel mark: dim outline + bright copy revealed bottom-up */}
        <div className="ld-mark relative w-[9.5em] h-[9.5em] md:w-[12em] md:h-[12em] text-[1em]">
          <div ref={glow} className="absolute -inset-6 rounded-full blur-3xl bg-white/30" style={{ opacity: 0.15 }} />
          <img src="/images/angel-mark.webp" alt="" width="384" height="384" className="absolute inset-0 w-full h-full object-contain opacity-[0.16]" />
          <img ref={fill} src="/images/angel-mark.webp" alt="" width="384" height="384" className="absolute inset-0 w-full h-full object-contain" style={{ clipPath: "inset(100% 0% 0% 0%)" }} />
        </div>

        <div className="flex flex-col items-center gap-3">
          <p className="flex flex-wrap justify-center font-[dmsanssemibold] uppercase tracking-[0.18em] text-[1.25em] md:text-[2em]" aria-label="Angel Web Creations">
            {TITLE.split(" ").map((word, wi) => (
              <span key={wi} className="flex overflow-hidden mr-[0.6em] last:mr-0" aria-hidden="true">
                {word.split("").map((c, i) => <span key={i} className="ld-char inline-block">{c}</span>)}
              </span>
            ))}
          </p>
          <p className="ld-tag font-[dmmonoitalic] text-[0.8em] md:text-[1em] tracking-widest uppercase text-white/70">websites with wings</p>
        </div>

        <div className="flex items-center gap-4 font-[dmmonoregular] text-[0.8em] md:text-[0.9em] text-white/80 w-[14em]">
          <div className="relative h-px flex-1 bg-white/20 overflow-hidden">
            <div ref={bar} className="absolute inset-0 bg-white origin-left" style={{ transform: "scaleX(0)" }} />
          </div>
          <span ref={count} className="tabular-nums">000</span>
        </div>
      </div>
    </div>
  );
}
