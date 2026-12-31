/**
 * Design Tokens — student-course-management-system
 *
 * Source: Stitch MCP project 9268309948563160247
 * designTheme: {
 *   colorMode: "LIGHT",
 *   font: "LEXEND",
 *   roundness: "ROUND_EIGHT",
 *   customColor: "#135bec",
 *   saturation: 2
 * }
 */

// ─── COLORS ───────────────────────────────────────────────────────────────────

export const colors = {
    // EduCore Brand Palette
    primary: '#1A237E',    // Deep Navy (Headers, Sidebars)
    accent: '#2979FF',     // Electric Blue (Active states, CTAs)

    // Primary scale (Calculated from #1A237E)
    primaryLight: '#E8EAF6',  // hover backgrounds, badges
    primaryMid: '#3949AB',    // intermediate states
    primaryDark: '#121858',   // pressed / deep navy dark

    // Accent scale (Calculated from #2979FF)
    accentLight: '#E3F2FD',
    accentDark: '#1565C0',

    // Backgrounds
    bgLight: '#F5F7FA',  // Clean White / Subtle Gray background depth
    bgDark: '#101622',   // Reserved for dark mode

    // Surface
    white: '#ffffff',
    surfaceGray: '#F5F7FA',

    // Borders
    borderLight: '#E2E8F0',
    borderMid: '#CBD5E1',

    // Status — Semantic
    success: { bg: '#E8F5E9', text: '#2E7D32', badge: '#C8E6C9' },
    onLeave: { bg: '#FFF3E0', text: '#EF6C00', badge: '#FFE0B2' }, // For "On-Leave"
    graduated: { bg: '#E3F2FD', text: '#1565C0', badge: '#BBDEFB' }, // For "Graduated"
    error: { bg: '#FFEBEE', text: '#C62828', badge: '#FFCDD2' },

    // Text
    textPrimary: '#1A237E',   // Deep Navy for headings
    textSecondary: '#455A64', // Blue Gray 700 for body
    textMuted: '#90A4AE',     // Blue Gray 300
    textDisabled: '#CFD8DC',
};

// ─── TYPOGRAPHY ───────────────────────────────────────────────────────────────

export const typography = {
    // Global font: Inter or Roboto
    fontFamily: {
        primary: ['Inter', 'Roboto', 'sans-serif'],
    },

    // Hierarchy: H1 (32px Bold), H2 (24px Semi-Bold), Body (16px Regular)
    hierarchy: {
        h1: { size: '2rem', weight: 700 },      // 32px
        h2: { size: '1.5rem', weight: 600 },    // 24px
        body: { size: '1rem', weight: 400 },    // 16px
    },

    weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
    },

    sizes: {
        '2xs': '0.625rem',
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',      // 16px
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',    // 24px (H2)
        '3xl': '2rem',      // 32px (H1)
    },

    lineHeights: {
        tight: '1.2',
        normal: '1.5',
        relaxed: '1.7',
    },
};

// ─── SPACING ──────────────────────────────────────────────────────────────────
// Base unit: 4px/8px grid system
export const spacing = {
    grid: 4,
    1: '0.25rem',  //  4px
    2: '0.5rem',   //  8px
    3: '0.75rem',  // 12px
    4: '1rem',     // 16px (p-4 mobile)
    6: '1.5rem',   // 24px (p-6 desktop)
    8: '2rem',     // 32px
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
};

// ─── BORDER RADIUS ────────────────────────────────────────────────────────────
// Stitch roundness: "ROUND_EIGHT" = 8px as base

export const borderRadius = {
    none: '0',
    sm: '0.25rem',   //  4px
    DEFAULT: '0.5rem',    //  8px  ← Stitch ROUND_EIGHT base
    lg: '0.75rem',   // 12px
    xl: '0.75rem',   // 12px — cards, panels
    '2xl': '1rem',      // 16px — hero sections
    full: '9999px',    // pill / fully rounded
};

// ─── SHADOWS ──────────────────────────────────────────────────────────────────

export const shadows = {
    sm: '0 1px 2px 0 rgba(0,0,0,0.05)',
    DEFAULT: '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
    md: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
    lg: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
    // Primary glow (used on CTA buttons)
    primary: '0 8px 25px -4px rgba(19,91,236,0.30)',
};

// ─── Z-INDEX ──────────────────────────────────────────────────────────────────

export const zIndex = {
    base: 0,
    content: 10,
    sticky: 20,
    overlay: 40,
    sidebar: 50,
    modal: 60,
    tooltip: 70,
};

// ─── BREAKPOINTS ──────────────────────────────────────────────────────────────

export const breakpoints = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
};

// ─── TRANSITIONS ──────────────────────────────────────────────────────────────

export const transitions = {
    fast: '150ms ease',
    DEFAULT: '200ms ease',
    slow: '300ms ease',
};

// ─── CONSOLIDATED EXPORT ──────────────────────────────────────────────────────

const theme = {
    colors,
    typography,
    spacing,
    borderRadius,
    shadows,
    zIndex,
    breakpoints,
    transitions,
};

export default theme;
