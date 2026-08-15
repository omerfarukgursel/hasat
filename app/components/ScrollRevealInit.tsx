"use client";

import { useEffect } from "react";

export default function ScrollRevealInit() {
  useEffect(() => {
    let isMounted = true;

    async function initGsap() {
      const gsapModule = await import("gsap");
      const scrollTriggerModule = await import("gsap/ScrollTrigger");

      if (!isMounted) return;

      const gsap = gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      // Reveal animation for elements with .gsap-reveal class
      const revealElements = document.querySelectorAll(".gsap-reveal");

      revealElements.forEach((el) => {
        gsap.to(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
        });
      });

      // Hide header on scroll down, show on scroll up
      let lastScroll = 0;
      const header = document.querySelector("header");

      const handleScroll = () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll <= 0) {
          header?.classList.remove("-translate-y-full");
          return;
        }

        if (
          currentScroll > lastScroll &&
          !header?.classList.contains("-translate-y-full")
        ) {
          header?.classList.add("-translate-y-full");
        } else if (
          currentScroll < lastScroll &&
          header?.classList.contains("-translate-y-full")
        ) {
          header?.classList.remove("-translate-y-full");
        }
        lastScroll = currentScroll;
      };

      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    }

    initGsap();

    return () => {
      isMounted = false;
    };
  }, []);

  return null;
}
