# FORVALA Portfolio - Frontend Design System

## 1. Aesthetic & Vibe
- **Style**: Corporate Minimalist / Brutalist-leaning.
- **Color Palette**: 
  - **Backgrounds**: Deep black (`#0a0a0a`) and crisp white (`#ffffff`).
  - **Accents**: Subtle grays (`text-gray-400`, `text-gray-500`) and low-opacity white/black (`bg-white/5`, `border-black/[0.03]`).
- **Texture**: Utilizes subtle noise overlays (`grid-bg-dark`), blurred backdrops (`backdrop-blur-xl`), and minimal 1px borders.

## 2. Typography
- **Headings**: Massive, bold, and tightly spaced. Uses `tracking-[-0.04em]` and tight line-heights (`leading-[0.95]`) to create a monumental, editorial feel (e.g., `text-5xl md:text-8xl`).
- **Labels & Micro-copy**: Very small, heavily tracked out (spaced). Uses `text-[10px]` or `text-[11px]`, `tracking-[0.25em]`, `uppercase`, and `font-semibold`. This creates a sophisticated, technical look contrasting the massive headings.
- **Body Text**: Functional, legible, often in `text-gray-500` with standard line-heights (`leading-relaxed`).

## 3. Motion & Animation (Framer Motion)
- **Easings**: Heavy use of custom cubic-bezier easings for a cinematic, premium feel. 
  - *Standard Expo*: `[0.16, 1, 0.3, 1]` (Fast out, slow in).
  - *Dramatic Sweep*: `[0.76, 0, 0.24, 1]` (Used for button background sweeps).
- **Interactions**: 
  - **Magnetic Buttons**: Elements slightly pull towards the cursor.
  - **Hover Sweeps**: Buttons often have a pseudo-element that scales from `scale-x-0` to `scale-x-100` on hover, changing the background color fluidly.
  - **Text Reveal**: Characters or words slide up from behind a mask (`y: 100% -> y: 0`) for an elegant entrance.
- **Page Transitions**: Smooth opacities and subtle Y-axis translations (`y: 20 -> y: 0`).

## 4. UI Components
- **Buttons**: Square or sharply rounded, often combining a monochrome base with an inverted hover state. Always wrapped in `MagneticButton` for micro-interaction.
- **Navigation**: Clean text links with a 1px underline that slides in on hover.
- **Cards**: Minimalist borders, muted content that brightens or shifts slightly (`translate-x-1`, `translate-y-1`) on hover.
