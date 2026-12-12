import { useEffect, useRef } from "react";
import gsap from "gsap";
import Header from "./Header";
import SectionHeading from "./SectionHeading";
import RevealText from "./RevealText";
import ImageWave from "./ImageWave";

export default function Hero() {
  const ref = useRef(null);
  useEffect(() => {
    gsap.fromTo(ref.current.querySelector(".wipe-cover"), { yPercent: 0 }, { yPercent: -100, duration: 1.2, ease: "power2.inOut", delay: 0.3 });
  }, []);

  return (
    <div className="relative overflow-hidden h-screen flex flex-col">
      <Header />
      <SectionHeading as="h1" texts={["angel web creations"]} className="md:text-[6.6em] text-[1.85em]" />
      <div className="grow flex md:flex-row flex-col-reverse">
        <div role="img" aria-label="Angel Web Creations web studio" className="md:h-full h-1/2 md:w-1/2 bg-[url('/images/noncoloredgirly.webp')] bg-cover bg-center overflow-hidden font-[dmmonoregular] flex flex-col justify-end">
          <div className="md:px-[1.6em] px-[1em] md:py-[1em] py-[0.6em] w-2/3 md:w-full">
            <RevealText>
              <p className="md:text-[1.2em] text-[1em] font-semibold uppercase font-[dmmonoitalic] mb-[0.6em] overflow-hidden inline-block">
                angel web creations <span className="text-base text-nowrap">[web studio]</span>
              </p>
              <p className="md:text-[1em] text-[0.8em] uppercase overflow-hidden inline-block md:leading-none leading-tight">
                Websites with wings. SEO-first, fast-loading and built to rank.{" "}
              </p>
              <p className="md:text-[1em] text-[0.8em] uppercase overflow-hidden inline-block md:leading-none leading-tight">
                We build sites people find on Google, and remember.
              </p>
            </RevealText>
          </div>
        </div>

        <div className="md:w-1/2 md:h-full h-1/2 md:relative bg-[url('/images/coloredgirly.webp')] bg-cover bg-center">
          <RevealText className="absolute right-0 bottom-0 z-10 pointer-events-none">
            <p className="date md:px-[1.6em] px-[1em] md:py-[1em] py-[0.6em] md:text-[1.2em] text-[1em] font-[dmmonoregular] leading-none overflow-hidden inline-block pointer-events-none">
              ©2026
            </p>
          </RevealText>
          <div ref={ref} className="relative h-full w-full overflow-hidden">
            <ImageWave className="h-full w-full" textureImage="/images/coloredgirly.webp" />
            <div className="wipe-cover absolute top-0 left-0 h-full w-full bg-[#0D0D0D] pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
