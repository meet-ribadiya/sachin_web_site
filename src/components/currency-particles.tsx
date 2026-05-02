"use client";

interface CurrencyParticle {
  id: number;
  symbol: string;
  label: string;
  left: string;
  top: string;
  size: string;
  opacity: number;
  duration: string;
  delay: string;
  rotation: string;
}

const PARTICLES: CurrencyParticle[] = [
  { id: 1, symbol: "\u20b9", label: "Rupee", left: "7%", top: "18%", size: "1rem", opacity: 0.12, duration: "18s", delay: "0s", rotation: "-14deg" },
  { id: 2, symbol: "$", label: "Dollar", left: "14%", top: "73%", size: "1rem", opacity: 0.1, duration: "20s", delay: "1.6s", rotation: "12deg" },
  { id: 3, symbol: "\u20ac", label: "Euro", left: "24%", top: "42%", size: "0.92rem", opacity: 0.1, duration: "17s", delay: "3.1s", rotation: "-8deg" },
  { id: 4, symbol: "AED", label: "Dirham", left: "34%", top: "82%", size: "0.76rem", opacity: 0.09, duration: "22s", delay: "2s", rotation: "10deg" },
  { id: 5, symbol: "\u20b9", label: "Rupee", left: "46%", top: "14%", size: "1.04rem", opacity: 0.11, duration: "19s", delay: "4.2s", rotation: "-10deg" },
  { id: 6, symbol: "$", label: "Dollar", left: "58%", top: "64%", size: "0.96rem", opacity: 0.1, duration: "21s", delay: "1.2s", rotation: "6deg" },
  { id: 7, symbol: "\u20ac", label: "Euro", left: "69%", top: "26%", size: "0.98rem", opacity: 0.1, duration: "23s", delay: "3.8s", rotation: "-18deg" },
  { id: 8, symbol: "AED", label: "Dirham", left: "79%", top: "76%", size: "0.74rem", opacity: 0.09, duration: "20s", delay: "2.6s", rotation: "14deg" },
  { id: 9, symbol: "\u20b9", label: "Rupee", left: "88%", top: "46%", size: "1rem", opacity: 0.1, duration: "18s", delay: "5s", rotation: "-5deg" },
];

export default function CurrencyParticles() {
  const particleElements = PARTICLES.map((particle) => (
    <span
      key={particle.id}
      aria-label={particle.label}
      className="absolute select-none font-semibold text-brand-gold/75 animate-currency-float"
      style={{
        left: particle.left,
        top: particle.top,
        fontSize: particle.size,
        opacity: particle.opacity,
        animationDuration: particle.duration,
        animationDelay: particle.delay,
        textShadow: "0 0 18px rgba(212, 175, 55, 0.16)",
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
