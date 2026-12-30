"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

function isElementOverDark(el: HTMLElement | null): boolean {
  if (!el || typeof window === "undefined") return false;

  // Fast path: declarative data-theme avoids expensive getComputedStyle walks
  const themed = el.closest("[data-theme]") as HTMLElement | null;
  if (themed) {
    const theme = themed.dataset.theme;
    if (theme === "dark" || theme === "void") return true;
    if (theme === "light") return false;
  }

  let curr: HTMLElement | null = el;
  while (curr && curr !== document.documentElement) {
    try {
      const bg = window.getComputedStyle(curr).backgroundColor;
      if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") {
        const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (match) {
          const r = parseInt(match[1], 10);
          const g = parseInt(match[2], 10);
          const b = parseInt(match[3], 10);
          const a = match[4] !== undefined ? parseFloat(match[4]) : 1;
          if (a > 0.4) {
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            return luminance < 0.45;
          }
        }
      }
    } catch {
      // ignore
    }

    curr = curr.parentElement;
  }

  return (
    document.documentElement.classList.contains("dark") ||
    document.body.classList.contains("dark")
  );
}

/**
 * Single-point Swiss-Brutalist Monochrome Precision Cursor (Zero mix-blend-mode).
 * - Outer wrapper moves directly via GPU translate3d on mousemove (0ms lag, 0 React re-renders).
 * - Inner shape keeps the spring half-turn spin (180°) diamond ↔ hollow square morph.
 */
export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isTextInput, setIsTextInput] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isCrosshair, setIsCrosshair] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isTextInputRef = useRef(false);
  const isDarkRef = useRef(false);
  const isCrosshairRef = useRef(false);
  const lastTargetRef = useRef<HTMLElement | null>(null);
  const lastPosRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.body.classList.add("md:cursor-none");

    const setCursorPos = (x: number, y: number) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
    };

    const updateTarget = (target: HTMLElement | null) => {
      if (!target || target === lastTargetRef.current) return;
      lastTargetRef.current = target;

      const nextDark = isElementOverDark(target);
      if (nextDark !== isDarkRef.current) {
        isDarkRef.current = nextDark;
        setIsDark(nextDark);
      }

      const nextInput =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable ||
        Boolean(target.closest("input, textarea, [contenteditable='true']"));
      if (nextInput !== isTextInputRef.current) {
        isTextInputRef.current = nextInput;
        setIsTextInput(nextInput);
      }

      const isClickable = Boolean(
        target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.getAttribute("role") === "button" ||
          target.dataset.cursorHover === "true" ||
          target.classList.contains("cursor-pointer") ||
          target.closest(
            "a, button, [role='button'], [data-cursor-hover='true'], .cursor-pointer"
          )
      );
      const nextHovered = isClickable && !nextInput;
      if (nextHovered !== isHoveredRef.current) {
        isHoveredRef.current = nextHovered;
        setIsHovered(nextHovered);
      }

      const nextCrosshair = Boolean(
        target.classList.contains("cursor-crosshair") ||
          target.closest(".cursor-crosshair")
      );
      if (nextCrosshair !== isCrosshairRef.current) {
        isCrosshairRef.current = nextCrosshair;
        setIsCrosshair(nextCrosshair);
      }
    };

    let scrollRaf = 0;

    const onMouseMove = (e: MouseEvent) => {
      // Instant 1:1 hardware-accelerated tracking (zero spring delay)
      setCursorPos(e.clientX, e.clientY);
      lastPosRef.current = { x: e.clientX, y: e.clientY };

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
        updateTarget(e.target as HTMLElement | null);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
    };
    const onMouseLeave = () => {
      isVisibleRef.current = false;
      lastTargetRef.current = null;
      isHoveredRef.current = false;
      isTextInputRef.current = false;
      setIsVisible(false);
      setIsHovered(false);
      setIsClicked(false);
      setIsTextInput(false);
    };
    const onMouseOver = (e: MouseEvent) => {
      updateTarget(e.target as HTMLElement | null);
    };
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const { x, y } = lastPosRef.current;
        if (x >= 0 && y >= 0) {
          const el = document.elementFromPoint(x, y) as HTMLElement | null;
          if (el) updateTarget(el);
        }
      });
    };
    const onCustomHover = (e: Event) => {
      const customEvent = e as CustomEvent<{ isHovered: boolean }>;
      if (customEvent.detail !== undefined) {
        const next = Boolean(customEvent.detail.isHovered);
        isHoveredRef.current = next;
        setIsHovered(next);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    window.addEventListener("mouseenter", onMouseEnter, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("cursor-hover-override", onCustomHover);

    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      document.body.classList.remove("md:cursor-none");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("cursor-hover-override", onCustomHover);
    };
  }, []);

  const isFrame = isHovered || isCrosshair;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[10000] hidden md:block will-change-transform"
      style={{ transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)" }}
    >
      <motion.div
        style={{ borderStyle: "solid" }}
        animate={{
          width: isCrosshair ? 16 : isHovered ? 18 : 8,
          height: isCrosshair ? 16 : isHovered ? 18 : 8,
          rotate: isCrosshair ? 45 : isHovered ? 180 : 45,
          scale: isClicked ? 0.72 : 1,
          borderRadius: isFrame ? 2 : 1,
          borderWidth: isFrame ? 1.75 : 0,
          borderColor: isDark ? "#ffffff" : "#0a0a0a",
          backgroundColor: isFrame
            ? isDark
              ? "rgba(255, 255, 255, 0.1)"
              : "rgba(10, 10, 10, 0.06)"
            : isDark
            ? "#ffffff"
            : "#0a0a0a",
          boxShadow: isDark
            ? "0 0 0 1px rgba(10, 10, 10, 0.55)"
            : "0 0 0 1px rgba(255, 255, 255, 0.85)",
          opacity: isVisible && !isTextInput ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 420,
          damping: 26,
          mass: 0.2,
        }}
      />
    </div>
  );
}
