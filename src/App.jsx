import { useCallback, useEffect, useState } from "react";
import Loader from "./components/Loader";
import Hero from "./components/Hero";
import About from "./components/About";
import Process from "./components/Process";
import Services from "./components/Services";
import Works from "./components/Works";
import Connect from "./components/Connect";
import FooterMarquee from "./components/FooterMarquee";

export default function App() {
  // reload on width change so GSAP layouts recalc (same as original)
  useEffect(() => {
    window.initialWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== window.initialWidth) window.location.reload();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const [revealed, setRevealed] = useState(false); // page mounts as the curtain starts opening
  const [done, setDone] = useState(false);          // loader unmounts once the curtain is gone
  const reveal = useCallback(() => setRevealed(true), []);
  const finish = useCallback(() => setDone(true), []);

  return (
    <>
      {!done && <Loader onReveal={reveal} onDone={finish} />}
      {revealed && <Page />}
    </>
  );
}

function Page() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white select-none overflow-hidden">
      <div className="noiseoverlay fixed z-[999] h-screen w-full bg-[url('/svg/noiseoverlay.svg')] bg-cover bg-center pointer-events-none opacity-50" />
      <Hero />
      <About />
      <Process />
      <Services />
      <Works />
      <Connect />
      <FooterMarquee />
    </div>
  );
}
