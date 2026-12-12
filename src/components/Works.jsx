import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import SectionHeading from "./SectionHeading";
import { useContact } from "./ContactContext";

const projects = [
  {
    title: "Kitsune Talent",
    subtitle: "jobs, careers & hiring platform",
    description: "A careers and hiring platform where job seekers browse open roles and HR teams publish jobs and hiring stories – with an AI job-description generator, PDF export and a search-ready site.",
    img: "/images/kitsune-project.webp",
    link: "https://kitsune-talents.vercel.app/",
  },
  {
    title: "Angel Web Creations",
    subtitle: "SEO websites & 3D experiences",
    description: "A studio website for SEO websites, full stack web apps, browser extensions and smooth 3D experiences – built to be found first, with clean semantic code, structured data and fast Core Web Vitals.",
    img: "/images/angel-web-creations-project.webp",
    link: "https://angel-web-creations-react.vercel.app/",
  },
  {
    title: "Aural Headphones",
    subtitle: "scroll-driven 3D headphone store",
    description: "A headphone store with a scroll-driven 3D experience, built SEO first: six models with specs, product details and a shopping bag.",
    img: "/images/aural-project.webp",
    link: "https://aural-site-livid.vercel.app/",
  },
  {
    title: "Xincord",
    subtitle: "social feed, stories & reels",
    description: "A social web experience that blends Instagram, Discord, Twitter and reels – photo feed, stories, trending topics and friend suggestions.",
    img: "/images/xincord-project.webp",
    link: "https://xincord.vercel.app/",
  },
  {
    title: "Tesla Scroll Experience",
    subtitle: "cinematic scroll-driven site",
    description: "A cinematic, scroll-driven Tesla experience: each scroll moves through a new chapter, with feature call-outs and a progress indicator.",
    img: "/images/tesla-project.webp",
    link: "https://tesla-scroll-site-ebon.vercel.app/",
  },
];

// three marquee columns, each starting at a different project so they never mirror each other
const rotate = (arr, n) => [...arr.slice(n), ...arr.slice(0, n)];
const cols = [rotate(projects, 0), rotate(projects, 2), rotate(projects, 4)];

function Card({ title, subtitle, description, img, link, onHoverStart, onHoverEnd, onGetYours }) {
  return (
    <div className="bg-[#1E1E1E] rounded-md overflow-hidden p-3 w-full md:w-[22vw]" onMouseEnter={onHoverStart} onMouseLeave={onHoverEnd}>
      <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} live site`} className="block">
        <img className="w-full rounded-md aspect-video object-cover cursor-pointer" src={img} alt={`${title} website screenshot`} width="1280" height="720" loading="lazy" decoding="async" />
      </a>
      <h3 className="font-[dmsanssemibold] text-[1em] mt-3.5">{title}</h3>
      <p className="text-[0.75em] text-base">{subtitle}</p>
      <p className="text-[0.75em] text-[#888888] leading-snug mt-2 normal-case">{description}</p>
      <div className="flex gap-2.5 mt-3">
        <button onClick={onGetYours} className="bg-angel hover:bg-angel-dark transition-colors font-[dmsanssemibold] text-white w-full text-[0.8em] cursor-pointer py-1 px-2 rounded-xs capitalize">start a project</button>
        <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} live site`} className="bg-white w-8 aspect-square text-[0.65em] py-1 px-2 rounded-xs cursor-pointer shrink-0 block">
          <img className="w-full h-full object-contain scale-125" src="/svg/eye.svg" alt="" />
        </a>
      </div>
    </div>
  );
}

export default function Works() {
  const { openContact } = useContact();
  const colRefs = useRef([]);
  const tweens = useRef([]);
  const [showAll, setShowAll] = useState(false);

  // vertical infinite marquee, alternating directions
  useEffect(() => {
    colRefs.current.forEach((el, i) => {
      if (!el) return;
      const from = i % 2 === 0 ? "-50%" : "0%";
      const to = i % 2 === 0 ? "0%" : "-50%";
      tweens.current[i] = gsap.fromTo(el, { y: from }, { y: to, duration: 45, ease: "none", repeat: -1 });
    });
    return () => tweens.current.forEach((t) => t && t.kill());
  }, []);

  const slow = (i) => tweens.current[i] && gsap.to(tweens.current[i], { timeScale: 0.1, duration: 0.5 });
  const fast = (i) => tweens.current[i] && gsap.to(tweens.current[i], { timeScale: 1, duration: 0.5 });

  return (
    <section id="projects" aria-label="Projects" className="overflow-hidden md:h-screen min-h-screen flex flex-col bg-[#0D0D0D]">
      <SectionHeading texts={["projects", "04"]} className="md:text-[9.5em] text-[2.5em]" />

      {/* desktop */}
      <div className="grow min-h-0 hidden md:flex justify-center">
        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-10 px-20 border-x border-zinc-800">
          {cols.map((col, ci) => (
            <div key={ci} className="relative overflow-hidden h-full">
              <div ref={(el) => (colRefs.current[ci] = el)} className="flex flex-col gap-6">
                {[...col, ...col].map((p, i) => (
                  <Card key={`c${ci}-${i}`} {...p} onHoverStart={() => slow(ci)} onHoverEnd={() => fast(ci)}
                        onGetYours={openContact} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* mobile */}
      <div className="md:hidden block px-[1em]">
        <div className="grow flex md:hidden flex-col px-6 py-12 border-x border-zinc-800">
          <div className="flex flex-col gap-6">
            {(showAll ? projects : projects.slice(0, 3)).map((p, i) => (
              <Card key={`m-${i}`} {...p} onGetYours={openContact} />
            ))}
          </div>
          {!showAll && (
            <button onClick={() => setShowAll(true)} className="mt-6 py-2 px-4 bg-angel text-white font-[dmsanssemibold] rounded-md text-sm self-center">
              Checkout More
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
