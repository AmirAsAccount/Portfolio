"use client";

import Link from "next/link";
import { usePageTransition } from "./TransitionProvider";

export default function TransitionLink({ href, onClick, children, ...rest }) {
  const { navigate } = usePageTransition();

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
