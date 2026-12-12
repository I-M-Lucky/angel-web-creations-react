import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useContact } from "./ContactContext";
import ContactModal from "./ContactModal";

export default function Header() {
  const items = useRef([]);
  const { isContactOpen, openContact, closeContact } = useContact();
  const add = (el) => { if (el && !items.current.includes(el)) items.current.push(el); };

  useEffect(() => {
    gsap.fromTo(items.current,
      { yPercent: 100, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
      { yPercent: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.out", stagger: 0.05, delay: 0.3 });

    // hover: blue text wipes in from bottom
    items.current.forEach((el) => {
      const span = el.querySelector("span");
      el.addEventListener("mouseenter", () => gsap.to(span, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "power2.out" }));
      el.addEventListener("mouseleave", () => gsap.to(span, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.6, ease: "power2.inOut" }));
    });
  }, []);

  return (
    <>
      <header className="flex justify-between items-center font-[dmmonoregular] text-[1em] py-[1em] md:px-[1.8em] px-[1em] text-white">
        <a href="/" ref={add} aria-label="Angel Web Creations home" className="inline-flex items-center gap-2 relative cursor-pointer overflow-hidden h-9">
          <span className="absolute inset-0 flex items-center gap-2 text-base pointer-events-none" style={{ clipPath: "inset(100% 0 0 0)" }}>
            <span aria-hidden="true" className="block h-7 w-7 bg-base" style={{ WebkitMaskImage: "url(/images/angel-mark.webp)", maskImage: "url(/images/angel-mark.webp)", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center" }} />
            <b className="font-[dmsanssemibold] font-normal uppercase tracking-[0.2em] text-[1.15em]">Angel</b>
          </span>
          <img src="/images/angel-mark.webp" alt="" width="28" height="28" className="h-7 w-7 object-contain" />
          <b className="font-[dmsanssemibold] font-normal uppercase tracking-[0.2em] text-[1.15em]">Angel</b>
        </a>
        <button onClick={openContact} ref={add} className="uppercase relative cursor-pointer overflow-hidden text-white">
          start a project
          <span className="absolute left-0 top-0 w-full h-full text-base" style={{ clipPath: "inset(100% 0 0 0)" }}>start a project</span>
        </button>
      </header>
      {isContactOpen && <ContactModal onClose={closeContact} />}
    </>
  );
}
