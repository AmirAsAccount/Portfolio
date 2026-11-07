"use client";

import { createContext, useCallback, useContext, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const ORDER = ["/", "/working-on", "/completed"];

const TransitionContext = createContext({ navigate: () => {} });
export const usePageTransition = () => useContext(TransitionContext);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function TransitionProvider({ children }) {
  const shell = useRef(null);
  const isTransitioning = useRef(false);
  const direction = useRef(1);
  const router = useRouter();
  const pathname = usePathname();

  const page = () => shell.current?.querySelector("main");

  const navigate = useCallback(
    (href) => {
      if (isTransitioning.current || href === pathname) return;
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      const from = ORDER.indexOf(pathname);
      const to = ORDER.indexOf(href);
      direction.current = to >= from ? 1 : -1;

      isTransitioning.current = true;
      gsap.to(page(), {
        x: () => -direction.current * window.innerWidth * 0.5,
        opacity: 0,
        duration: 0.45,
        ease: "power3.in",
        onComplete: () => router.push(href),
      });
    },
    [pathname, router]
  );

  useGSAP(
    () => {
      if (!isTransitioning.current) return;
      window.scrollTo(0, 0);
      gsap.fromTo(
        page(),
        { x: () => direction.current * window.innerWidth * 0.5, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(page(), { clearProps: "transform,opacity" });
            isTransitioning.current = false;
          },
        }
      );
    },
    { dependencies: [pathname] }
  );

  return (
    <TransitionContext.Provider value={{ navigate }}>
      <div ref={shell}>{children}</div>
    </TransitionContext.Provider>
  );
}
