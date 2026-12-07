"use client";

import { useEffect } from "react";

/* Scroll reveals and the nav's scrolled state.
   Content is visible by default: globals.css hides [data-reveal] only under
   html.has-motion (set before first paint in layout.tsx), and this marks each
   one .is-in once as it enters the viewport. */
export function Motion() {
  useEffect(() => {
    const html = document.documentElement;
    /* the head script drops has-motion if this runs late (a slow dev
       compile); turn it back on so scroll reveals still play */
    html.classList.add("has-motion");
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const show = (el: Element) => el.classList.add("is-in");

    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            show(e.target);
            io?.unobserve(e.target);
          }
        },
        { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
      );
      for (const el of els) io.observe(el);
    } else {
      els.forEach(show);
    }

    const nav = document.querySelector(".nav");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        nav?.classList.toggle("is-scrolled", window.scrollY > 8),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    html.classList.add("motion-ready");

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
