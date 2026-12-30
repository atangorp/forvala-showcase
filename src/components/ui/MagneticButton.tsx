"use client";

import { useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  download,
  ariaLabel,
  strength = 0.2,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  /** When set, the anchor downloads instead of navigating (href must be a file). */
  download?: boolean | string;
  ariaLabel?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const isCoarseRef = useRef<boolean | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 20, mass: 0.1 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const innerX = useTransform(smoothX, (v) => v * 0.5);
  const innerY = useTransform(smoothY, (v) => v * 0.5);

  const handleMouseEnter = useCallback(() => {
    if (isCoarseRef.current === null && typeof window !== "undefined") {
      isCoarseRef.current = window.matchMedia("(pointer: coarse)").matches;
    }
    if (isCoarseRef.current || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  }, []);

  const handleMouse = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isCoarseRef.current === null && typeof window !== "undefined") {
        isCoarseRef.current = window.matchMedia("(pointer: coarse)").matches;
      }
      if (isCoarseRef.current || !ref.current) return;
      const rect = rectRef.current ?? ref.current.getBoundingClientRect();
      rectRef.current = rect;
      const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      rawX.set(x);
      rawY.set(y);
    },
    [strength, rawX, rawY]
  );

  const reset = useCallback(() => {
    rectRef.current = null;
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const isAnchor = Boolean(href);
  const needsButtonSemantics = !isAnchor && Boolean(onClick);
  const isInteractive = isAnchor || Boolean(onClick);

  const Content = (
    <motion.div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: smoothX, y: smoothY }}
      className={`relative flex items-center justify-center ${
        isInteractive ? "cursor-pointer" : ""
      } ${className}`}
      onClick={onClick}
      // Bare divs are mouse-only. Give click-only variants real button
      // semantics; anchor variants inherit focusability from <a>.
      role={needsButtonSemantics ? "button" : undefined}
      tabIndex={needsButtonSemantics ? 0 : undefined}
      onKeyDown={
        needsButtonSemantics
          ? (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
    >
      <motion.div
        style={{ x: innerX, y: innerY }}
        className="w-full h-full flex items-center justify-center"
      >
        {children}
      </motion.div>
    </motion.div>
  );

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        download={download === true ? "" : download || undefined}
        aria-label={ariaLabel}
        className={className.includes("w-full") ? "block w-full h-full" : "inline-block"}
      >
        {Content}
      </a>
    );
  }

  return Content;
}
