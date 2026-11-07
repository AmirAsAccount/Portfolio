"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import Card from "./Card";

gsap.registerPlugin(Flip, useGSAP);

export default function FilterGrid({ items, types }) {
  const [type, setType] = useState("All");
  const [selected, setSelected] = useState([]);
  const grid = useRef(null);
  const flipState = useRef(null);

  const allSkills = useMemo(
    () => [...new Set(items.flatMap((i) => i.skills))].sort((a, b) => a.localeCompare(b)),
    [items]
  );
  const counts = useMemo(() => {
    const c = {};
    items.forEach((i) => (c[i.type] = (c[i.type] || 0) + 1));
    return c;
  }, [items]);

  const isVisible = (i) =>
    (type === "All" || i.type === type) &&
    (selected.length === 0 || selected.some((s) => i.skills.includes(s)));
  const visibleCount = items.filter(isVisible).length;

  const update = (change) => {
    flipState.current = Flip.getState(grid.current.querySelectorAll(".card"));
    change();
  };

  useGSAP(
    () => {
      if (!flipState.current) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      Flip.from(flipState.current, {
        duration: reduce ? 0 : 0.55,
        ease: "power2.inOut",
        absolute: true,
        scale: true,
        onEnter: (els) =>
          gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: reduce ? 0 : 0.45 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: reduce ? 0 : 0.3 }),
      });
      flipState.current = null;
    },
    { dependencies: [type, selected], scope: grid }
  );

  const toggleSkill = (s) =>
    update(() =>
      setSelected((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]))
    );

  const clearAll = () =>
    update(() => {
      setType("All");
      setSelected([]);
    });

  return (
    <>
      <div className="filters reveal" role="group" aria-label="Filter">
        <div className="filters__row">
          <span className="filters__label">Type</span>
          <div className="filters__chips">
            {["All", ...types.filter((t) => counts[t])].map((t) => {
              const n = t === "All" ? items.length : counts[t] || 0;
              return (
                <button
                  key={t}
                  type="button"
                  className={type === t ? "chip is-active" : "chip"}
                  aria-pressed={type === t}
                  onClick={() => update(() => setType(t))}
                >
                  {t} <span className="chip__count">{n}</span>
                </button>
              );
            })}
          </div>
        </div>

        {allSkills.length > 0 && (
          <div className="filters__row">
            <span className="filters__label">Skills</span>
            <div className="filters__chips">
              {allSkills.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={selected.includes(s) ? "chip is-active" : "chip"}
                  aria-pressed={selected.includes(s)}
                  onClick={() => toggleSkill(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {(type !== "All" || selected.length > 0) && (
          <button type="button" className="filters__clear" onClick={clearAll}>
            clear filters
          </button>
        )}
      </div>

      <div className="grid reveal" ref={grid}>
        {items.map((item, i) => (
          <Card key={`${item.title}-${i}`} {...item} hidden={!isVisible(item)} />
        ))}
      </div>

      <p className="empty" aria-live="polite">
        {visibleCount === 0 ? <em>nothing here yet</em> : ""}
      </p>
    </>
  );
}
