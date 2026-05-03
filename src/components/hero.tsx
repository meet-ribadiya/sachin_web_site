"use client";

import { useCallback, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import CurrencyParticles from "./currency-particles";
import GraphCanvas from "./graph-canvas";

function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (!section) {
    return;
  }

  const header = document.querySelector("header");
  const headerOffset = header instanceof HTMLElement ? header.offsetHeight : 0;
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: Math.max(sectionTop - headerOffset - 8, 0),
    behavior: "smooth",
  });
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  const handleConsultPress = useCallback(() => {
    scrollToSection("contact");
  }, []);

  const handleServicesPress = useCallback(() => {
    scrollToSection("services");
  }, []);

  const heroBadge = "SB Accounting Office \u2022 Ahmedabad";
  const proofItems = [
    "Audit-ready systems",
    "Tax and ROC support",
    "Founder-friendly guidance",
  ];
  const proofChips = proofItems.map((item) => (
    <span
      key={item}
      className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white/85"
    >
      {item}
    </span>
  ));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-blue scroll-mt-28"
    >
      <GraphCanvas />
      <CurrencyParticles />

      <motion.div
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        <div className="absolute left-[-12%] top-[-12%] h-[56%] w-[56%] rounded-full bg-gradient-to-br from-brand-blue-light via-brand-blue-light to-brand-gold/[0.08] blur-[150px] opacity-70" />
        <div className="absolute bottom-[-16%] right-[-8%] h-[52%] w-[52%] rounded-full bg-gradient-to-tl from-brand-teal/[0.08] via-brand-blue-light to-brand-blue blur-[160px] opacity-65" />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.65) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.65) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-gold/35 bg-brand-gold/10 px-5 py-2.5 text-sm font-semibold text-brand-gold-light backdrop-blur-md"
        >
          <ShieldCheck className="h-4 w-4 text-brand-gold" />
          <span>{heroBadge}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: "easeOut" }}
          className="max-w-3xl text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-brand-white sm:text-[3rem] md:text-[4.1rem]"
        >
          Precision Finance for 
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-[#f3dfa0] to-brand-gold animate-gradient-pan">
            Confident Business Growth
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-base leading-8 text-brand-light-slate md:text-lg"
        >
          Audits, bookkeeping, taxation, and strategic advisory designed to keep your
          business compliant, resilient, and ready for its next stage of growth with{" "}
          <span className="font-semibold text-brand-gold">Sachin Baravaliya</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.44, ease: "easeOut" }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={handleConsultPress}
            className="group relative inline-flex min-w-[220px] items-center justify-center gap-2 overflow-hidden rounded-full border border-brand-gold/30 bg-[linear-gradient(135deg,#f5d86a_0%,#d4af37_52%,#c59b1e_100%)] px-8 py-3.5 text-base font-bold text-brand-blue shadow-[0_14px_40px_rgba(212,175,55,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(212,175,55,0.3)] active:translate-y-0 active:scale-[0.985]"
            type="button"
          >
            <span className="pointer-events-none absolute inset-[1px] rounded-full border border-white/28" />
            <span className="relative z-10">Book a Consultation</span>
          </button>

          <button
            onClick={handleServicesPress}
            className="group inline-flex min-w-[220px] items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-8 py-3.5 text-base font-semibold text-brand-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold/40 hover:bg-white/[0.1] hover:text-brand-gold active:translate-y-0 active:scale-[0.985]"
            type="button"
          >
            Explore Services
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.56, ease: "easeOut" }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {proofChips}
        </motion.div>
      </motion.div>
    </section>
  );
}
