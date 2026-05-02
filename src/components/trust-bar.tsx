"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { trustBadges, trustStats } from "@/lib/site-data";

function AnimatedTrustValue({ suffix, target }: { suffix: string; target: number }) {
  const [value, setValue] = useState(0);
  const rootRef = useRef<HTMLSpanElement>(null);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStartedRef.current) {
          return;
        }

        hasStartedRef.current = true;
        const startTime = performance.now();
        const durationMs = 1400;

        const animate = (currentTime: number) => {
          const progress = Math.min((currentTime - startTime) / durationMs, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * easedProgress));

          if (progress < 1) {
            window.requestAnimationFrame(animate);
          }
        };

        window.requestAnimationFrame(animate);
      },
      { threshold: 0.45 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [target]);

  return (
    <span ref={rootRef} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  const statCards = trustStats.map((stat, index) => (
    <motion.article
      key={stat.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/25 hover:bg-white/[0.08] hover:shadow-[0_22px_50px_rgba(10,25,47,0.2)]"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-2xl font-black text-brand-white sm:text-3xl">
          <AnimatedTrustValue suffix={stat.suffix} target={stat.value} />
        </p>
        <span className="rounded-full border border-brand-gold/25 bg-brand-gold/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand-gold-light">
          Trusted
        </span>
      </div>
      <p className="mt-3 text-base font-semibold text-brand-white">{stat.label}</p>
      <p className="mt-2 text-sm leading-6 text-brand-light-slate">{stat.detail}</p>
    </motion.article>
  ));

  const badgeElements = trustBadges.map((badge) => (
    <div
      key={badge}
      className="inline-flex items-center gap-2 rounded-full border border-brand-gold/20 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-light sm:text-sm"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
      {badge}
    </div>
  ));

  return (
    <section className="relative overflow-hidden bg-brand-blue py-18 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[12%] top-0 h-52 w-52 rounded-full bg-brand-gold/[0.08] blur-[120px]" />
        <div className="absolute bottom-0 right-[8%] h-64 w-64 rounded-full bg-brand-teal/[0.08] blur-[140px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="mb-10 flex max-w-3xl flex-col gap-3 text-center sm:mb-12">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-brand-gold/20 bg-brand-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
            Why clients stay
          </span>
          <h2 className="bg-gradient-to-r from-brand-white via-brand-gold-light to-brand-gold bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
            Steady compliance support with a premium client experience.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{statCards}</div>

        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">{badgeElements}</div>
      </div>
    </section>
  );
}
