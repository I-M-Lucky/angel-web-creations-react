import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import { useContact } from "./ContactContext";
gsap.registerPlugin(ScrollTrigger);

const cards = [
  { cls: "card1 translate-x-full", img: "/images/card1.webp", label: "Canvas Phase" },
  { cls: "card2", img: "/images/card2.webp", label: "Design Phase" },
  { cls: "card3 -translate-x-full", img: "/images/card3.webp", label: "Code Phase" },
];

export default function Process() {
  const { openContact } = useContact();

  useEffect(() => {
    const mobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      gsap.to(".card1 h3, .card2 h3, .card3 h3", {
        y: 40, opacity: 0, duration: 0.4, ease: "power2.in",
        scrollTrigger: { trigger: ".parentContainer", start: "top 20%", toggleActions: "play none none reverse" },
      });
      gsap.timeline({
        scrollTrigger: { trigger: ".cardscroller", start: "top 24%", end: `bottom ${mobile ? "50%" : "80%"}`, scrub: true, pin: true },
      })
        .from(".card1", { xPercent: -150, rotateY: 28, zIndex: 1, ease: "power2.out" }, 0)
        .from(".card3", { xPercent: 150, rotateY: 28, zIndex: 3, ease: "power2.out" }, 0)
        .from(".card2", { rotateY: 28, zIndex: 2, ease: "power2.out" }, 0);
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" aria-label="Process" className="overflow-hidden min-h-screen flex flex-col">
      <SectionHeading texts={["process", "02"]} className="md:text-[9.5em] text-[2.5em]" />
      <div className="cardscroller md:h-[200vh] h-[120vh] relative my-28">
        <div className="parentContainer relative w-full flex items-center justify-center">
          {cards.map((c) => (
            <div key={c.label} className={`${c.cls} md:w-[18em] w-[26em] md:scale-100 scale-125 relative`}>
              <img className="w-full object-cover object-center" src={c.img} alt={c.label} />
              <h3 className="absolute w-full text-center uppercase -bottom-[2.4em] md:text-[1.25em] text-[1em]">{c.label}</h3>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full flex flex-col items-center gap-2 mb-20">
        <p className="text-center font-[dmsanssemibold] md:text-[1.4em] text-[1em] uppercase w-4/5 md:w-full">
          We shape your idea into a website that speaks, ranks and stays in people’s minds: designed with purpose, built to load fast, launched with care
        </p>
        <button onClick={openContact} aria-label="Start a project">
          <span className="md:text-[1.6em] text-[1em] text-white uppercase border border-angel bg-angel hover:bg-angel-dark transition-colors px-6 py-2 rounded-sm mt-4 flex items-center gap-2 cursor-pointer">
            start a project <FiArrowRight />
          </span>
        </button>
      </div>
    </section>
  );
}
