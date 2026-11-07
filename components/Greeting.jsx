"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import greetings from "@/data/greetings";

gsap.registerPlugin(useGSAP);

const normalize = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();

const keysFor = (g) => [g.name, ...(g.aliases || [])].map(normalize);

function findLanguage(query, list) {
  const q = normalize(query);
  if (!q) return -1;
  const exact = list.findIndex((g) => keysFor(g).includes(q));
  if (exact !== -1) return exact;
  if (q.length < 3) return -1;
  return list.findIndex((g) => keysFor(g).some((k) => k.startsWith(q)));
}

function Phrase({ phrase }) {
  return (
    <>
      <em className="outline">{phrase.greet}</em>
      {phrase.rest}
    </>
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Greeting({ phrases = greetings }) {
  const [index, setIndex] = useState(0);
  const [measureIndex, setMeasureIndex] = useState(1);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [notFound, setNotFound] = useState(false);

  const root = useRef(null);
  const box = useRef(null);
  const line = useRef(null);
  const text = useRef(null);
  const measure = useRef(null);
  const hint = useRef(null);
  const form = useRef(null);
  const input = useRef(null);
  const busy = useRef(false);
  const scale = useRef(1);

  const { contextSafe } = useGSAP({ scope: root });

  const pad = (side) => parseFloat(getComputedStyle(box.current)[side]) || 0;
  const available = () => box.current.clientWidth - pad("paddingLeft") - pad("paddingRight");
  const fitFor = (w) => Math.min(1, available() / w);
  const applyScale = (s) => {
    scale.current = s;
    line.current.style.fontSize = `${s}em`;
  };

  useEffect(() => {
    const fitCurrent = () => {
      if (busy.current) return;
      applyScale(fitFor(text.current.offsetWidth / scale.current));
    };
    fitCurrent();
    document.fonts?.ready.then(fitCurrent);
    window.addEventListener("resize", fitCurrent);
    return () => window.removeEventListener("resize", fitCurrent);
  }, []);

  const goTo = contextSafe((to) => {
    if (busy.current || to === index) return;

    flushSync(() => setMeasureIndex(to));
    const nextScale = fitFor(measure.current.offsetWidth);
    const nextHeight =
      measure.current.offsetHeight * nextScale + pad("paddingTop") + pad("paddingBottom");

    const swap = () => {
      setIndex(to);
      applyScale(nextScale);
    };

    if (reducedMotion()) {
      swap();
      return;
    }

    busy.current = true;
    gsap.set(box.current, { height: box.current.offsetHeight });
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(box.current, { clearProps: "height" });
          busy.current = false;
        },
      })
      .to(line.current, { xPercent: -35, opacity: 0, duration: 0.45, ease: "power2.in" })
      .to(box.current, { height: nextHeight, duration: 0.6, ease: "power2.inOut" }, 0)
      .add(swap)
      .fromTo(
        line.current,
        { xPercent: 35, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.65, ease: "power3.out", immediateRender: false }
      );
  });

  const openSearch = contextSafe(() => {
    setSearchOpen(true);
    const instant = reducedMotion();
    gsap
      .timeline({ onComplete: () => input.current?.focus() })
      .to(hint.current, { x: -30, autoAlpha: 0, duration: instant ? 0 : 0.3, ease: "power2.in" })
      .fromTo(
        form.current,
        { x: 40, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: instant ? 0 : 0.5, ease: "power3.out" }
      );
  });

  const closeSearch = contextSafe(() => {
    setSearchOpen(false);
    setQuery("");
    setNotFound(false);
    const instant = reducedMotion();
    gsap
      .timeline()
      .to(form.current, { x: 40, autoAlpha: 0, duration: instant ? 0 : 0.3, ease: "power2.in" })
      .fromTo(
        hint.current,
        { x: -30, autoAlpha: 0 },
        { x: 0, autoAlpha: 1, duration: instant ? 0 : 0.45, ease: "power3.out" }
      );
  });

  const submit = (e) => {
    e.preventDefault();
    const found = findLanguage(query, phrases);
    if (found === -1) {
      setNotFound(true);
      return;
    }
    setNotFound(false);
    setQuery("");
    goTo(found);
  };

  const current = phrases[index];
  const measured = phrases[measureIndex];

  return (
    <div className="hello-intro" ref={root}>
      <h1 className="page-title reveal">
        <button
          type="button"
          className="hello"
          onClick={() => goTo((index + 1) % phrases.length)}
          aria-label={`${current.greet}${current.rest} (${current.name}). Click for the next language.`}
        >
          <span className="hello__box" ref={box}>
            <span className="hello__line" ref={line} lang={current.lang} dir={current.dir || "ltr"}>
              <span className="hello__text" ref={text}>
                <Phrase phrase={current} />
              </span>
            </span>
            <span
              className="hello__measure"
              ref={measure}
              lang={measured.lang}
              dir={measured.dir || "ltr"}
              aria-hidden="true"
            >
              <Phrase phrase={measured} />
            </span>
          </span>
        </button>
      </h1>

      <div className="hello-lang reveal">
        <button
          type="button"
          className="hello-hint"
          ref={hint}
          onClick={openSearch}
          tabIndex={searchOpen ? -1 : 0}
          aria-hidden={searchOpen}
        >
          (click to see other languages)
        </button>

        <form
          className="hello-form"
          ref={form}
          onSubmit={submit}
          aria-hidden={!searchOpen}
          role="search"
        >
          <input
            ref={input}
            className="hello-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setNotFound(false);
            }}
            onKeyDown={(e) => e.key === "Escape" && closeSearch()}
            placeholder="type a language, then Enter"
            aria-label="Type a language to switch the greeting"
            autoComplete="off"
            spellCheck={false}
            tabIndex={searchOpen ? 0 : -1}
          />
          <button
            type="button"
            className="hello-close"
            onClick={closeSearch}
            aria-label="Close language search"
            tabIndex={searchOpen ? 0 : -1}
          >
            &times;
          </button>
          <p className="hello-status" aria-live="polite">
            {notFound ? <em>idk that one</em> : searchOpen ? `now: ${current.name}` : ""}
          </p>
        </form>
      </div>
    </div>
  );
}
