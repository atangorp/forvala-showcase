"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

function computePoliteTarget(
  target: HTMLElement | null,
  mouseX: number,
  mouseY: number,
  vw: number,
  vh: number
): { x: number; y: number; focused: boolean } {
  const pad = 42;
  const clamp = (x: number, y: number) => ({
    x: Math.max(46, Math.min(vw - 46, x)),
    y: Math.max(92, Math.min(vh - 46, y)),
  });

  if (!target) {
    return { ...clamp(mouseX + 64, mouseY + 54), focused: false };
  }

  const blockEl = target.closest(
    "a, button, [role='button'], article, input, textarea, p, h1, h2, h3"
  ) as HTMLElement | null;

  if (!blockEl) {
    return { ...clamp(mouseX + 64, mouseY + 54), focused: false };
  }

  const rect = blockEl.getBoundingClientRect();
  const isInteractive = Boolean(
    blockEl.matches("a, button, [role='button'], input, textarea")
  );

  if (rect.width > vw * 0.85 && rect.height > vh * 0.65) {
    return { ...clamp(mouseX + 64, mouseY + 54), focused: false };
  }

  let tx = rect.right + pad;
  let ty = Math.max(rect.top + 24, Math.min(rect.bottom - 24, mouseY));

  if (tx > vw - 46) {
    tx = rect.left - pad;
  }

  if (tx < 46 || tx > vw - 46) {
    tx = Math.min(vw - 48, rect.right - 22);
    ty = rect.top - pad;
    if (ty < 88) ty = rect.bottom + pad;
  }

  return { ...clamp(tx, ty), focused: isInteractive };
}

export function ForvalaCompanion() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  // Starts AWAKE on the resting pad for a few seconds so visitors notice both VALA & its home base
  const [isSleeping, setIsSleeping] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  const shellRef = useRef<HTMLDivElement>(null);
  const visorRef = useRef<HTMLDivElement>(null);
  const eyesRef = useRef<HTMLDivElement>(null);
  const padRef = useRef<HTMLButtonElement>(null);

  const mouseRef = useRef({ x: 200, y: 200 });
  const targetRef = useRef({ x: 51, y: 680 });
  const posRef = useRef({ x: 51, y: 680 });
  const velRef = useRef({ x: 0, y: 0 });
  const tiltRef = useRef({ rx: 0, ry: 0 });
  const eyeOffsetRef = useRef({ x: 0, y: 0 });
  const isSleepingRef = useRef(false);
  const isRestingIntroRef = useRef(true);
  const isFocusedRef = useRef(false);
  const lastTargetRef = useRef<HTMLElement | null>(null);
  const padRestRef = useRef({ x: 51, y: 680 });
  const userToggledRef = useRef(false);

  const measurePadRestPos = () => {
    const padEl = padRef.current;
    if (padEl) {
      const r = padEl.getBoundingClientRect();
      padRestRef.current = { x: r.left + r.width / 2, y: r.top - 18 };
    } else if (typeof window !== "undefined") {
      padRestRef.current = { x: 51, y: window.innerHeight - 54 };
    }
    return padRestRef.current;
  };

  useEffect(() => {
    isSleepingRef.current = isSleeping;
    if (isSleeping) {
      targetRef.current = { ...padRestRef.current };
      if (isFocusedRef.current) {
        isFocusedRef.current = false;
        const t = setTimeout(() => setIsFocused(false), 0);
        return () => clearTimeout(t);
      }
    }
  }, [isSleeping]);

  // Desktop-only activation + 3s awake rest on the pad before gently following the cursor
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const initX = 51;
    const initY = window.innerHeight - 54;
    mouseRef.current = { x: initX + 160, y: initY - 140 };
    targetRef.current = { x: initX, y: initY };
    posRef.current = { x: initX, y: initY };
    const enableTimer = setTimeout(() => setEnabled(true), 0);

    const departTimer = setTimeout(() => {
      isRestingIntroRef.current = false;
    }, 3000);

    return () => {
      clearTimeout(enableTimer);
      clearTimeout(departTimer);
    };
  }, []);

  // Natural random blinking while awake
  useEffect(() => {
    if (!enabled || isSleeping) return;
    let timer: ReturnType<typeof setTimeout>;
    let unblink: ReturnType<typeof setTimeout>;

    const scheduleBlink = () => {
      const delay = 2600 + Math.random() * 2800;
      timer = setTimeout(() => {
        setIsBlinking(true);
        unblink = setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 145);
      }, delay);
    };

    scheduleBlink();
    return () => {
      clearTimeout(timer);
      clearTimeout(unblink);
    };
  }, [enabled, isSleeping]);

  // Ultra-slow dreamy chase loop (stays put when cursor leaves the website)
  useEffect(() => {
    if (!enabled) return;

    // Snap & cache initial resting position once padRef has mounted
    const initialRest = measurePadRestPos();
    posRef.current = { ...initialRest };
    targetRef.current = { ...initialRest };

    let rafId = 0;
    let scrollRaf = 0;
    let lastTime = performance.now();

    const updateFocused = (next: boolean) => {
      if (next !== isFocusedRef.current) {
        isFocusedRef.current = next;
        setIsFocused(next);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };

      // Keep VALA perched awake on the pad during the initial intro period
      if (isSleepingRef.current || isRestingIntroRef.current) {
        return;
      }

      const el = e.target as HTMLElement | null;
      if (el === lastTargetRef.current) return;
      lastTargetRef.current = el;

      if (padRef.current && (el === padRef.current || padRef.current.contains(el))) {
        const rest = padRestRef.current;
        targetRef.current = { x: rest.x, y: rest.y - 14 };
        updateFocused(true);
        return;
      }

      const polite = computePoliteTarget(
        el,
        e.clientX,
        e.clientY,
        window.innerWidth,
        window.innerHeight
      );
      targetRef.current = { x: polite.x, y: polite.y };
      updateFocused(polite.focused);
    };

    const onScroll = () => {
      if (isSleepingRef.current || isRestingIntroRef.current || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const { x, y } = mouseRef.current;
        const el = document.elementFromPoint(x, y) as HTMLElement | null;
        if (el && el !== lastTargetRef.current) {
          lastTargetRef.current = el;
          const polite = computePoliteTarget(
            el,
            x,
            y,
            window.innerWidth,
            window.innerHeight
          );
          targetRef.current = { x: polite.x, y: polite.y };
          updateFocused(polite.focused);
        }
      });
    };

    const onResize = () => {
      const rest = measurePadRestPos();
      if (isSleepingRef.current || isRestingIntroRef.current) {
        targetRef.current = { ...rest };
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05); // clamp dt for tab switches
      lastTime = now;

      const p = posRef.current;
      const v = velRef.current;
      const onPad = isSleepingRef.current || isRestingIntroRef.current;
      const t = onPad ? padRestRef.current : targetRef.current;
      const m = mouseRef.current;

      // Critically-damped velocity spring: smooth ease-in takeoff (starts at v=0)
      // and soft buttery deceleration — zero sudden jerk on frame 1!
      const stiffness = onPad ? 14 : 4.2;
      const damping = onPad ? 7.2 : 4.3;
      const ax = (t.x - p.x) * stiffness - v.x * damping;
      const ay = (t.y - p.y) * stiffness - v.y * damping;
      v.x += ax * dt;
      v.y += ay * dt;
      p.x += v.x * dt;
      p.y += v.y * dt;

      // Soft breathing bob
      const floatY = isSleepingRef.current
        ? Math.sin(now * 0.0014) * 2
        : Math.sin(now * 0.002) * 4.2;

      // 3D head orientation blends cursor gaze with gentle flight bank
      const dx = isSleepingRef.current ? 0 : m.x - p.x;
      const dy = isSleepingRef.current ? 10 : m.y - p.y;
      const bankRy = isSleepingRef.current ? 0 : Math.max(-10, Math.min(10, v.x * 0.04));
      const bankRx = isSleepingRef.current ? 0 : Math.max(-8, Math.min(8, -v.y * 0.03));
      const desiredRy = isSleepingRef.current
        ? 0
        : Math.max(-28, Math.min(28, dx * 0.09 + bankRy));
      const desiredRx = isSleepingRef.current
        ? -6
        : Math.max(-20, Math.min(20, -dy * 0.09 + bankRx));
      tiltRef.current.rx += (desiredRx - tiltRef.current.rx) * 0.06;
      tiltRef.current.ry += (desiredRy - tiltRef.current.ry) * 0.06;

      // Eye tracking inside the plump VALA-STAR silhouette (stays comfortably centered)
      const dist = Math.hypot(dx, dy) || 1;
      const maxEye = 2.6;
      const desiredEyeX = isSleepingRef.current ? 0 : (dx / dist) * Math.min(maxEye, dist * 0.025);
      const desiredEyeY = isSleepingRef.current ? 0.8 : (dy / dist) * Math.min(maxEye, dist * 0.025);
      eyeOffsetRef.current.x += (desiredEyeX - eyeOffsetRef.current.x) * 0.09;
      eyeOffsetRef.current.y += (desiredEyeY - eyeOffsetRef.current.y) * 0.09;

      if (shellRef.current) {
        shellRef.current.style.transform = `translate3d(${(p.x - 27).toFixed(2)}px, ${(
          p.y -
          27 +
          floatY
        ).toFixed(2)}px, 0) perspective(460px) rotateX(${tiltRef.current.rx.toFixed(
          2
        )}deg) rotateY(${tiltRef.current.ry.toFixed(2)}deg)`;
      }

      if (visorRef.current) {
        visorRef.current.style.transform = `rotate(-6deg) translate3d(${(
          tiltRef.current.ry * 0.08
        ).toFixed(2)}px, ${(-tiltRef.current.rx * 0.08).toFixed(2)}px, 0)`;
      }

      if (eyesRef.current) {
        eyesRef.current.style.transform = `translate3d(${eyeOffsetRef.current.x.toFixed(
          2
        )}px, ${eyeOffsetRef.current.y.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  if (!enabled || pathname === "/deck" || pathname === "/arcade") return null;

  const handleTogglePad = () => {
    userToggledRef.current = true;
    isRestingIntroRef.current = false;
    setIsSleeping((prev) => !prev);
  };

  return (
    <>
      {/* VALA-STAR — Permanent Accent 4-Point Star Companion (smooth rounded, zero mouth/blush) */}
      <div
        ref={shellRef}
        aria-hidden="true"
        style={{ willChange: "transform", width: 54, height: 54 }}
        className="fixed top-0 left-0 z-[9990] pointer-events-none hidden md:flex items-center justify-center"
      >
        {/* Subtle floating zZ when sleeping */}
        {isSleeping && (
          <span className="absolute -top-2 -right-1 text-[9px] font-mono font-semibold tracking-wider text-accent animate-pulse select-none">
            zZ
          </span>
        )}

        {/* Seamless Cobalt VALA-STAR silhouette with lightweight static offset shadow (no GPU blur filter) */}
        <svg
          width="54"
          height="54"
          viewBox="0 0 120 120"
          className="absolute inset-0"
        >
          <g transform="rotate(-6 60 60)">
            <path
              d="M 60.00 14.00 C 67.52 36.82 82.18 52.14 104.00 60.00 C 82.18 67.86 67.52 83.18 60.00 106.00 C 52.48 83.18 37.82 67.86 16.00 60.00 C 37.82 52.14 52.48 36.82 60.00 14.00 Z"
              fill="rgba(0,0,0,0.14)"
              stroke="rgba(0,0,0,0.14)"
              strokeWidth="11"
              strokeLinejoin="round"
              strokeLinecap="round"
              transform="translate(0, 4.5)"
            />
            <path
              d="M 60.00 14.00 C 67.52 36.82 82.18 52.14 104.00 60.00 C 82.18 67.86 67.52 83.18 60.00 106.00 C 52.48 83.18 37.82 67.86 16.00 60.00 C 37.82 52.14 52.48 36.82 60.00 14.00 Z"
              fill="var(--accent)"
              stroke="var(--accent)"
              strokeWidth="11"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* Clean crisp white pill eyes tracking the cursor — friendly, calm, zero anger */}
        <div
          ref={visorRef}
          className="relative z-10 flex items-center justify-center"
        >
          <div ref={eyesRef} className="flex items-center gap-[5.8px]">
            {isSleeping ? (
              <>
                <span className="block w-[7.5px] h-[2.8px] rounded-full bg-white" />
                <span className="block w-[7.5px] h-[2.8px] rounded-full bg-white" />
              </>
            ) : (
              [0, 1].map((eyeIdx) => (
                <span
                  key={eyeIdx}
                  className={`block w-[5.4px] rounded-full bg-white transition-all duration-100 ${
                    isBlinking
                      ? "h-[1.8px]"
                      : isFocused
                      ? "h-[9.5px]"
                      : "h-[11.2px]"
                  }`}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Compact Minimal Gray Front-Perspective Resting Pad (no text, hairline border) */}
      <button
        ref={padRef}
        type="button"
        onClick={handleTogglePad}
        aria-label={isSleeping ? "Bangunkan VALA" : "Tidurkan VALA"}
        className="fixed bottom-4 left-6 z-[85] hidden md:flex items-center justify-center group focus:outline-none"
        style={{ width: 54, height: 18 }}
      >
        {/* Subtle 3D thickness shadow underneath */}
        <span
          className={`absolute bottom-0 inset-x-0 h-[14px] rounded-[50%] transition-colors duration-300 ${
            isSleeping
              ? "bg-neutral-400/90 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.28)]"
              : "bg-neutral-300/80 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.16)]"
          }`}
        />
        {/* Clean gray elliptical top face with thin hairline border */}
        <span
          className={`relative -top-[2px] w-full h-[14px] rounded-[50%] border transition-all duration-300 group-hover:scale-[1.06] group-active:translate-y-[1px] ${
            isSleeping
              ? "bg-neutral-300 border-black/15"
              : "bg-neutral-200 border-black/10"
          }`}
        />
      </button>
    </>
  );
}
