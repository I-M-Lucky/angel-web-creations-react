import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TopMarquee from "./TopMarquee";
import SectionHeading from "./SectionHeading";
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const p1 = useRef(null), p2 = useRef(null), who = useRef(null), root = useRef(null), line = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([p1.current, p2.current], { opacity: 0 });
      gsap.set(who.current, { yPercent: 100, opacity: 0 });
      gsap.set(line.current, { height: 0 });
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom 40%", once: true }, defaults: { ease: "power3.out" } })
        .to([p1.current, p2.current], { opacity: 1, duration: 1, ease: "power4.out" })
        .to(who.current, { yPercent: 10, opacity: 1, duration: 0.4, ease: "power4.out" }, "+=0.2")
        .to(line.current, { height: "100%", duration: 0.8 }, "-=0.3");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <TopMarquee />
      <section ref={root} id="about" aria-label="About Angel Web Creations" className="overflow-hidden h-screen flex flex-col">
        <SectionHeading texts={["about", "01"]} className="md:text-[9.5em] text-[2.5em]" />
        <div className="grow md:flex relative">
          <div className="h-1/2 md:h-full border-b border-zinc-800 md:border-none flex items-center justify-center relative">
            <div className="relative w-[70%]">
              <h3 className="whoweare absolute -top-[2em] uppercase font-[dmmonoregular] text-[1.5em] overflow-hidden leading-none">
                <span ref={who} style={{ display: "inline-block", transformOrigin: "bottom" }}>who we are</span>
              </h3>
              <p ref={p1} className="uppercase font-[dmmonoregular] md:text-[1.3em] leading-tight">
                <span className="font-[dmmonoitalic] text-base">Angel Web Creations</span>{" "}
                is a web studio that turns ideas into websites that load fast, rank well and feel alive. We design and build SEO websites, full stack web apps, browser extensions and smooth 3D experiences, all on clean, semantic code that search engines and people both understand.
              </p>
            </div>
          </div>
          <div ref={line} className="hidden md:block w-px bg-zinc-800 absolute top-0 left-1/2 transform -translate-x-1/2" />
          <div className="h-1/2 md:h-full flex items-center justify-center">
            <div className="w-[70%]">
              <p ref={p2} className="uppercase font-[dmmonoregular] md:text-[1.3em] leading-tight">
                <span className="text-base">Based in India,</span>{" "}
                we work with clients across industries and borders. With 30+ projects built end to end, from first sketch to live deployment, we cover UI/UX design, development, animation and search optimisation, so the site you launch is the one people actually find.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
