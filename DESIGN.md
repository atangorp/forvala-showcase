# DESIGN.md — FORVALA Design System Specification

> **Aesthetic Philosophy**: Editorial Brutalism · Swiss Modernism · Mathematical Rigor  
> **Reference Tone**: High-fashion tech, Dieter Rams industrial restraint, monochrome spatial precision.

---

## 1. Color System

FORVALA rejects saturated consumer color palettes. The color system is built strictly on contrast, materiality, and light opacity.

### Foundational Canvas Tokens
| Token | Hex / Value | Purpose |
| :--- | :--- | :--- |
| `Canvas Light` | `#ffffff` / `#fafafa` | Primary daylight portfolio canvas |
| `Canvas Dark` | `#000000` / `#070b0e` | Research lab, vision simulator, & modal void |
| `Surface Elevated` | `rgba(255, 255, 255, 0.03)` | Subtle card elevation on dark mode |
| `Border Hairline Light` | `rgba(0, 0, 0, 0.06)` | Minimal 1px architectural line on light |
| `Border Hairline Dark` | `rgba(255, 255, 255, 0.08)` | Minimal 1px architectural line on dark |

### Monochromatic Text & Accents
| Token | Class | Usage |
| :--- | :--- | :--- |
| `Primary Text` | `text-black` / `text-white` | Titles, headlines, active tabs |
| `Secondary Text` | `text-gray-500` / `text-gray-400` | Body copy, technical descriptions |
| `Micro Muted` | `text-gray-400` / `text-white/40` | Metadata, badges, tracking labels |
| `Subtle Spec White` | `rgba(255, 255, 255, 0.85)` | Precision crosshairs and raycasting lines |

---

## 2. Typographic Scale & Hierarchy

### A. Display Headings (Monumental Scale)
- **Classes**: `text-[clamp(3.5rem,7.5vw,7.5rem)] font-bold tracking-[-0.05em] leading-[0.88]`
- **Usage**: Brand statement (`FORVALA`), page titles (`Engineering For Value`).
- **Characteristics**: Extremely tight negative tracking, tight line-height, zero decorative gradients.

### B. Section Subtitles
- **Classes**: `text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-tight`
- **Usage**: Section narrative anchors, project names.

### C. Technical Micro-Copy (Swiss Spec)
- **Classes**: `text-[9px]` to `text-[11px] font-semibold tracking-[0.25em] to [0.3em] uppercase font-mono`
- **Usage**: Eyebrows, figure numbers (`FIG. 01 / AI.TRAINER`), telemetry indicators, coordinates.

### D. Body Copy
- **Classes**: `text-sm sm:text-base text-gray-500 leading-relaxed font-light`
- **Usage**: Paragraphs, research abstracts, project summaries.

---

## 3. Motion & Physics Tokens

All animations must feel weighted, cinematic, and physical. Never use bouncy, cartoonish defaults.

```typescript
// src/lib/animations.ts
export const EASE_CINEMATIC = [0.76, 0, 0.24, 1]; // Heavy editorial sweep
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];  // Snappy precision settling
```

### Micro-Interactions
1. **Magnetic Pull**: Interactive targets subtly follow the user's cursor within a defined radius.
2. **1px Hairline Sweep**: Hover states reveal an underlying hairline or background fill using `scale-x-0` to `scale-x-100` via `EASE_CINEMATIC`.
3. **Text Reveal**: Headlines emerge upward from an invisible clip mask (`overflow-hidden`, `translateY: 100% -> 0%`).

---

## 4. Swiss-Brutalist Dino Runner Arcade Simulator Design System

The simulator represents a **minimalist Swiss-Brutalist offline runner**, rejecting all 80s neon arcade tropes.

### Visual Rules
- **Canvas**: Pure deep void (`#000000` or `#0a0a0a`) with ultra-faint ground baseline (`rgba(255, 255, 255, 0.2)`).
- **Entities**: Clean geometric pixel silhouettes for T-Rex, obstacles (cacti & pterodactyls), and high-contrast night sky telemetry.
- **HUD**: Autonomous score and high-score telemetry in crisp monospace tracking.

### Sound Rules (Acoustic Minimalist Synthesis)
- **No 8-Bit Bleeps**: Completely forbidden.
- **Tactile Jump**: Pure frequency swept wave for physical elevation.
- **Milestone Chime**: Pure dual-tone harmonic sine wave (880Hz / 1760Hz) with fast decay on 100-point milestones.
- **Crash Impulse**: Short filtered noise burst with swift decay on collision.

---

## 5. Anti-Patterns to Reject

| Anti-Pattern | Correct FORVALA Standard |
| :--- | :--- |
| Rainbow or neon gradient buttons / green AI glows | Monochromatic fill with inverted hover sweep |
| Rounded cartoon badges with emojis | Sharp or 1px hairline pill badges with uppercase tracking |
| `mix-blend-difference` on mousemove / heavy blur | Hardware-accelerated transforms & tone switching (Zero Lag) |
| Sluggish, heavy, or stuttering page interactions | Strict 60–120 FPS performance budget and zero-waste loops |
| Generic 80s arcade styling | High-art Swiss editorial precision & minimalist mechanics |
| Uncontrolled landscape CSS on desktop | Viewport height-gated landscape rules (`max-height: 520px`) |
| Concurrent background mobile/desktop loops | Strict viewport-gated conditional unmounting |
