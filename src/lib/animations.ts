// ═══════════════════════════════════════════════════════════
// FORVALA — Motion easing tokens
// Single source of truth for cubic-bezier curves (see DESIGN.md §3).
// Unused variant presets were pruned; add them back only when a
// component actually consumes them.
// ═══════════════════════════════════════════════════════════

/** Snappy precision settling — fast out, slow in. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** Controlled overshoot for tactile pops. */
export const EASE_OUT_BACK = [0.34, 1.56, 0.64, 1] as const;

/** Heavy editorial sweep — hover fills, scale-x reveals. */
export const EASE_CINEMATIC = [0.76, 0, 0.24, 1] as const;
