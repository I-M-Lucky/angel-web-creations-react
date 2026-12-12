import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Loader({ onComplete }) {
  const box = useRef(null);
  const wrap = useRef(null);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const bounce = gsap.to(box.current, { y: -30, duration: 0.4, ease: "power2.inOut", yoyo: true, repeat: -1 });
    const t = setTimeout(() => {
      bounce.kill();
      gsap.to(wrap.current, {
        opacity: 0, duration: 0.8, ease: "power1.out",
        onComplete: () => { setShow(false); onComplete?.(); },
      });
    }, 2500);
    return () => clearTimeout(t);
  }, [onComplete]);

  if (!show) return null;
  return (
    <div ref={wrap} className="fixed inset-0 flex gap-4 items-center justify-center bg-angel z-50">
      <div className="noiseoverlay fixed z-[999] h-screen w-full bg-[url('/svg/noiseoverlay.svg')] bg-cover bg-center pointer-events-none opacity-50" />
      <p className="text-[2.5em] font-[dmsanssemibold] text-white overflow-hidden">Angel Web Creations</p>
      <div ref={box} className="w-3.5 h-3.5 bg-white" />
    </div>
  );
}
