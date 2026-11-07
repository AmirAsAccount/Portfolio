"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Reveal({ children }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = root.current.querySelector(".section");
        const heroItems = hero ? gsap.utils.toArray(".reveal", hero) : [];
        const rest = gsap.utils
          .toArray(".reveal", root.current)
          .filter((el) => !heroItems.includes(el));

        gsap.from(heroItems, {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.35,
          ease: "power3.out",
        });

        gsap.set(rest, { y: 40, autoAlpha: 0 });
        ScrollTrigger.batch(rest, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
            }),
        });
      });
    },
    { scope: root }
  );

  return <div ref={root}>{children}</div>;
}
