import { useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";

export default function SmoothScroll({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const scroll = new LocomotiveScroll({ lenisOptions: { lerp: 0.08, wheelMultiplier: 1.2 } });
    return () => scroll.destroy();
  }, []);
  return (
    <div id="smooth-scroll" data-scroll-container ref={ref}>
      {children}
    </div>
  );
}
