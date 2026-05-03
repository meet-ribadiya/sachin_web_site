"use client";

interface CurrencyParticle {
  id: number;
  symbol: string;
  label: string;
  left: string;
  top: string;
  size: string;
  duration: string;
  delay: string;
  rotation: string;
  desktopOnly?: boolean;
}

const PARTICLES: CurrencyParticle[] = [
  { id: 1, symbol: "\u20b9", label: "Rupee", left: "7%", top: "18%", size: "1rem", duration: "18s", delay: "0s", rotation: "-14deg" },
  { id: 2, symbol: "$", label: "Dollar", left: "14%", top: "73%", size: "1rem", duration: "20s", delay: "1.6s", rotation: "12deg" },
  { id: 3, symbol: "\u20ac", label: "Euro", left: "24%", top: "42%", size: "0.92rem", duration: "17s", delay: "3.1s", rotation: "-8deg" },
  { id: 4, symbol: "AED", label: "Dirham", left: "34%", top: "82%", size: "0.76rem", duration: "22s", delay: "2s", rotation: "10deg" },
  { id: 5, symbol: "\u20b9", label: "Rupee", left: "46%", top: "14%", size: "1.04rem", duration: "19s", delay: "4.2s", rotation: "-10deg" },
  { id: 6, symbol: "$", label: "Dollar", left: "58%", top: "64%", size: "0.96rem", duration: "21s", delay: "1.2s", rotation: "6deg" },
  { id: 7, symbol: "\u20ac", label: "Euro", left: "69%", top: "26%", size: "0.98rem", duration: "23s", delay: "3.8s", rotation: "-18deg" },
  { id: 8, symbol: "AED", label: "Dirham", left: "79%", top: "76%", size: "0.74rem", duration: "20s", delay: "2.6s", rotation: "14deg" },
  { id: 9, symbol: "\u20b9", label: "Rupee", left: "88%", top: "46%", size: "1rem", duration: "18s", delay: "5s", rotation: "-5deg" },
  { id: 10, symbol: "$", label: "Dollar", left: "10%", top: "34%", size: "0.9rem", duration: "19s", delay: "0.8s", rotation: "-12deg" },
  { id: 11, symbol: "\u20ac", label: "Euro", left: "41%", top: "58%", size: "0.86rem", duration: "21s", delay: "4.8s", rotation: "9deg" },
  { id: 12, symbol: "AED", label: "Dirham", left: "83%", top: "18%", size: "0.74rem", duration: "24s", delay: "2.2s", rotation: "-7deg" },
  { id: 13, symbol: "\u20b9", label: "Rupee", left: "18%", top: "10%", size: "0.88rem", duration: "20s", delay: "1.1s", rotation: "15deg", desktopOnly: true },
  { id: 14, symbol: "$", label: "Dollar", left: "27%", top: "88%", size: "0.82rem", duration: "22s", delay: "3.5s", rotation: "-9deg", desktopOnly: true },
  { id: 15, symbol: "\u20ac", label: "Euro", left: "37%", top: "24%", size: "0.9rem", duration: "18s", delay: "5.2s", rotation: "6deg", desktopOnly: true },
  { id: 16, symbol: "AED", label: "Dirham", left: "52%", top: "86%", size: "0.72rem", duration: "23s", delay: "1.9s", rotation: "-16deg", desktopOnly: true },
  { id: 17, symbol: "\u20b9", label: "Rupee", left: "63%", top: "10%", size: "0.9rem", duration: "20s", delay: "4.9s", rotation: "8deg", desktopOnly: true },
  { id: 18, symbol: "$", label: "Dollar", left: "72%", top: "55%", size: "0.84rem", duration: "19s", delay: "2.4s", rotation: "-10deg", desktopOnly: true },
  { id: 19, symbol: "\u20ac", label: "Euro", left: "91%", top: "64%", size: "0.88rem", duration: "21s", delay: "0.6s", rotation: "14deg", desktopOnly: true },
  { id: 20, symbol: "AED", label: "Dirham", left: "95%", top: "32%", size: "0.72rem", duration: "24s", delay: "3.2s", rotation: "-4deg", desktopOnly: true },
];

export default function CurrencyParticles() {
  const particleElements = PARTICLES.map((particle) => (
    <span
      key={particle.id}
      aria-label={particle.label}
      className={`absolute select-none font-semibold text-brand-gold/85 animate-currency-float ${particle.desktopOnly ? "hidden md:block" : ""}`}
      style={{
        left: particle.left,
        top: particle.top,
        fontSize: particle.size,
        opacity: 0.35,
        animationDuration: particle.duration,
        animationDelay: particle.delay,
        textShadow: "0 0 22px rgba(212, 175, 55, 0.32)",
        fontFamily: "var(--font-inter), var(--font-geist-sans), Arial, Helvetica, sans-serif",
        ["--currency-rotate" as string]: particle.rotation,
      }}
    >
      {particle.symbol}
    </span>
  ));

  return (
    <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none" aria-hidden="true">
      {particleElements}
    </div>
  );
}
