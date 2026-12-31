import { useEffect, useRef, useState } from "react";

export function useInView<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  // Starts visible, so prerendered text shows before (or without) JavaScript.
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    // Only what is still below the screen is hidden, to fade in when reached.
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    setInView(false);
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      // Not a share of the element: a list taller than ten phone screens never
      // has 12% of itself on screen, so it stayed hidden.
      { rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, inView };
}
