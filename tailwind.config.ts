import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet Kitabah (dari galeri logo): jangkar ink-900 = Coklat Tinta
        // #4A3A22 (tombol utama + teks utama), gold-500 = Emas #D9A441
        // (aksen saja, bukan teks biasa), parchment-50 = Kertas Gading
        // #FAF6EB (latar halaman). Seluruh tangga diturunkan dari jangkar itu.
        ink: {
          50: "#f8f4ea",
          100: "#efe6cf",
          200: "#dfcda6",
          300: "#bfa26b",
          400: "#9c8148",
          500: "#8a6f3b",
          600: "#71592d",
          700: "#5d4a26",
          800: "#544324",
          900: "#4a3a22",
          950: "#2f2312",
        },
        gold: {
          100: "#faefce",
          200: "#f4e0a4",
          300: "#ecc978",
          400: "#e3b356",
          500: "#d9a441",
          600: "#b4832c",
          700: "#946b24",
        },
        parchment: {
          50: "#faf6eb",
          100: "#f6efdc",
          200: "#f0e4c6",
          300: "#e5d3a4",
          400: "#d6bc7c",
        },
        // Palet desain rombakan (18 Nov 2026, dari spesifikasi desain
        // terpilih AI Bridge + Hero Bingkai Ponsel): kanvas navy sangat
        // gelap, panel navy, teks terang, abu lavender, gradasi senja
        // biru ke ungu ke merah muda, dan hijau aksen pola hero ponsel.
        navy: {
          800: "#151b3d",
          900: "#0f142d",
          950: "#0a0e23",
        },
        lav: {
          200: "#e3e6f5",
          300: "#c6cbe8",
          400: "#9da1b8",
        },
        senja: {
          blue: "#5b7cff",
          violet: "#8b5cf6",
          pink: "#ec4899",
        },
        segar: {
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
        },
      },
      fontFamily: {
        sans: ["var(--font-latin)", "ui-sans-serif", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "Traditional Arabic", "serif"],
        naskh: ["var(--font-naskh)", "Amiri", "Traditional Arabic", "serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        tight: ["\"Inter Tight\"", "\"Inter\"", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["\"JetBrains Mono\"", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(74,58,34,0.05), 0 10px 30px -18px rgba(74,58,34,0.35)",
        lift: "0 24px 60px -32px rgba(74,58,34,0.55)",
      },
      backgroundImage: {
        "grain":
          "radial-gradient(circle at 1px 1px, rgba(74,58,34,0.09) 1px, transparent 0)",
        // Gradasi senja desain terpilih: biru ke ungu ke merah muda.
        "senja": "linear-gradient(100deg, #5b7cff 0%, #8b5cf6 55%, #ec4899 100%)",
        // Ladang titik di atas navy (FAQ dan panel gelap).
        "dotdark":
          "radial-gradient(circle at 1px 1px, rgba(170,180,230,0.16) 1px, transparent 0)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        drift: {
          "0%,100%": { transform: "translate3d(0,0,0) rotate(0deg)" },
          "50%": { transform: "translate3d(0,-10px,0) rotate(1.5deg)" },
        },
      },
      animation: {
        rise: "rise 0.6s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 9s linear infinite",
        drift: "drift 14s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
