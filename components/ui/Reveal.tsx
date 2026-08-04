"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number; // ms
  className?: string;
};

/**
 * Reveal, section-reveal primitive. Adds `is-in` when the element
 * first enters the viewport (binary hidden→shown, which keeps the
 * audit clean, no partial-opacity text). Reduced-motion handled in
 * CSS (.reveal). createElement is used for the polymorphic tag so
 * R3F's global JSX augmentation can't interfere.
 */
export function Reveal({ children, as, delay = 0, className }: RevealProps) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return createElement(
    Tag,
    {
      ref,
      className: cn("reveal", shown && "is-in", className),
      style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
    },
    children
  );
}
