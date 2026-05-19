"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function StickyContact() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={site.mailtoHref}
      aria-hidden={!show}
      className={`fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-accent text-[#1a0d3a] text-sm font-semibold px-5 py-3 shadow-lg shadow-accent/20 transition-all duration-300 hover:bg-accent-strong hover:text-white ${
        show
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      Get in touch
      <span aria-hidden>→</span>
    </a>
  );
}
