import SectionHeading from "./SectionHeading";
import VideoCloth from "./VideoCloth";
import { useContact } from "./ContactContext";

const taglines = ["WE BUILD WEBSITES WITH WINGS", "WE WRITE CODE THAT RANKS", "WE TELL STORIES THROUGH SCROLL", "WE OBSESS OVER SPEED", "WE LAUNCH END TO END", "WE GROW WITH YOU"];
const nav = ["Home", "About Us", "Process", "Services", "Projects", "Contact"];
const socials = [
  { name: "LinkedIn ↗", url: "https://www.linkedin.com/in/lokesh-chand-verma" },
  { name: "GitHub ↗", url: "https://github.com/I-M-Lucky/I-M-Lucky" },
];
const EMAIL = "showmeyouripfastfast@gmail.com";
const PHONE = "+919643388118";

export default function Connect() {
  const { openContact } = useContact();
  return (
    <section id="contact" aria-label="Contact" className="overflow-hidden min-h-screen flex flex-col bg-[#0D0D0D] text-white font-[dmmonoregular]">
      <SectionHeading texts={["connect", "05"]} className="md:text-[9.5em] text-[2.5em]" />

      <div className="md:flex flex-1 justify-between items-start md:mt-10 mt-[1.6em] md:px-8 px-[1em]">
        <div className="flex flex-col md:text-[1.25em] text-[1em] md:w-1/3">
          {taglines.map((t, i) => (
            <p key={i} className="text-base">
              <span className="text-white">{t.split(" ")[0]}</span> {t.split(" ").slice(1).join(" ")}
            </p>
          ))}
          <button onClick={openContact} className="mt-6 px-7 py-2.5 bg-angel hover:bg-angel-dark transition-colors text-white rounded-sm cursor-pointer font-[dmsanssemibold] w-fit" style={{ fontSize: "1em" }}>
            Start a Project →
          </button>
        </div>

        <div className="flex-1 my-[1.6em] flex justify-center md:w-1/3">
          <div className="w-full aspect-video flex items-center justify-center">
            <VideoCloth videoSrc="/video/angel-web-creations.mp4" />
          </div>
        </div>

        <div className="flex flex-col md:items-end gap-6 md:w-1/3">
          <div className="flex gap-8">
            <ul className="space-y-1 text-white md:text-[1em] text-[1.1em]">{nav.map((n, i) => <li key={i}>{n}</li>)}</ul>
            <ul className="space-y-1 text-white md:text-[1em] text-[1.1em]">
              {socials.map((s, i) => (
                <li key={i}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.name}</a></li>
              ))}
            </ul>
          </div>
          <div className="aspect-[3/4] md:w-[215px] bg-[url('/images/angelposter.webp')] bg-cover bg-center flex items-center justify-center mt-4" role="img" aria-label="Angel Web Creations web studio poster" />
        </div>
      </div>

      <div className="w-full border-y border-zinc-800 md:mt-12 mt-4 flex text-[1em]">
        <span className="flex-1 md:text-[1em] text-[0.55em] text-center py-[1em] border-r border-zinc-800">©2026 · Built by Angel Web Creations</span>
        <a href={`mailto:${EMAIL}`} className="md:flex-1 flex-[1.2] md:text-[1em] text-[0.55em] text-center py-[1em] border-r border-zinc-800 hover:text-base transition-colors">{EMAIL}</a>
        <a href="https://angel-web-creations.vercel.app" target="_blank" rel="noopener noreferrer" className="flex-1 md:text-[1em] text-[0.55em] text-center py-[1em] border-r border-zinc-800 hover:text-base transition-colors">Check out main website too ↗</a>
        <span className="flex-1 flex items-center justify-center gap-4 md:gap-6">
          <a href={`tel:${PHONE}`} className="md:text-[1em] text-[0.65em] text-center py-[1em] hover:text-base transition-colors">{PHONE}</a>
          <a href="https://wa.me/919643388118" target="_blank" rel="noopener noreferrer" aria-label="Chat with Angel Web Creations on WhatsApp" className="md:text-[1em] text-[0.65em] text-center py-[1em] hover:text-base transition-colors">WhatsApp ↗</a>
        </span>
      </div>
    </section>
  );
}
