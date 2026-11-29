/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1729",
          soft: "#2A3A55",
          mute: "#52627C",
          faint: "#64748B",
        },
        paper: "#FFFFFF",
        mist: "#F5F7FA",
        sand: "#F7F3EA",
        line: {
          DEFAULT: "#E3E9F2",
          strong: "#CBD5E1",
        },
        accent: {
          DEFAULT: "#1E5BB8",
          strong: "#123E82",
          soft: "#E9F0FB",
          tint: "#F2F6FC",
        },
        positive: "#1B7A4B",
        caution: "#9A6A12",
        negative: "#A4302A",
      },
      fontFamily: {
        sans: [
          '"Inter"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"SF Pro Display"',
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        serif: [
          '"Inter"',
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      fontSize: {
        hero: ["clamp(2.625rem, 5vw, 4rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        section: ["clamp(2.125rem, 4vw, 3rem)", { lineHeight: "1.14", letterSpacing: "-0.025em" }],
        secondary: ["clamp(1.75rem, 3vw, 2.25rem)", { lineHeight: "1.22", letterSpacing: "-0.02em" }],
        card: ["clamp(1.3125rem, 2vw, 1.5rem)", { lineHeight: "1.28", letterSpacing: "-0.02em" }],
        subheading: ["clamp(1.125rem, 1.5vw, 1.3125rem)", { lineHeight: "1.35", letterSpacing: "-0.01em" }],
        body: ["clamp(1rem, 1.2vw, 1.0625rem)", { lineHeight: "1.6", letterSpacing: "0" }],
        "body-sm": ["0.875rem", { lineHeight: "1.45", letterSpacing: "0" }],
        nav: ["clamp(0.875rem, 1vw, 0.9375rem)", { lineHeight: "1.4", letterSpacing: "-0.007em" }],
        btn: ["0.9375rem", { lineHeight: "1.2", letterSpacing: "-0.007em" }],
        label: ["0.75rem", { lineHeight: "1.3", letterSpacing: "0.01em" }],
        display: ["3.75rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-sm": ["2.5rem", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        eyebrow: ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.12em" }],
      },
      boxShadow: {
        lift: "0 1px 2px rgba(11,23,41,0.04), 0 18px 40px -20px rgba(11,23,41,0.22)",
        card: "0 1px 2px rgba(11,23,41,0.04), 0 10px 24px -18px rgba(11,23,41,0.18)",
        overlay: "0 16px 40px -12px rgba(11,23,41,0.22)",
        nav: "0 1px 0 rgba(11,23,41,0.06)",
      },
      maxWidth: {
        content: "1180px",
        prose: "68ch",
      },
      borderRadius: {
        control: "0.625rem",
        card: "0.875rem",
        feature: "1.25rem",
        xl2: "1.25rem",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        rise: "rise 460ms cubic-bezier(0.16, 1, 0.3, 1) both",
        fade: "fade 320ms ease-out both",
      },
    },
  },
  plugins: [],
};
