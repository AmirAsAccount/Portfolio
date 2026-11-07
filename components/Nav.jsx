"use client";

import { usePathname } from "next/navigation";
import TransitionLink from "./TransitionLink";

const links = [
  { href: "/", label: "About" },
  { href: "/working-on", label: "Working On" },
  { href: "/completed", label: "Completed" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="nav">
      <nav className="nav__links" aria-label="Main">
        {links.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <TransitionLink
              key={href}
              href={href}
              className={active ? "nav__link is-active" : "nav__link"}
              aria-current={active ? "page" : undefined}
            >
              {label}
            </TransitionLink>
          );
        })}
      </nav>
    </header>
  );
}
