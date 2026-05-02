"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, BriefcaseBusiness, Building2 } from "lucide-react";
import SectionHeading from "./section-heading";
import { aboutHighlights, aboutMetrics, aboutValues } from "@/lib/site-data";

const metricIcons = [Award, BriefcaseBusiness, Building2];

export default function AboutSection() {
  const highlightElements = aboutHighlights.map((item) => (
    <li
      key={item}
      className="rounded-2xl border border-brand-gold/20 bg-gradient-to-r from-brand-gold/[0.14] to-white px-4 py-3 text-sm font-semibold leading-6 text-brand-blue shadow-[0_14px_28px_rgba(212,175,55,0.08)] transition-transform duration-300 hover:-translate-y-0.5"
    >
      {item}
    </li>
  ));

  const metricCards = aboutMetrics.map((metric, index) => {
    const Icon = metricIcons[index] ?? Award;

    return (
      <div
        key={metric.label}
        className="group rounded-3xl border border-brand-blue/[0.1] bg-white p-5 shadow-[0_18px_40px_rgba(17,34,64,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/25 hover:shadow-[0_26px_50px_rgba(17,34,64,0.1)]"
      >
        <div className="mb-4 inline-flex rounded-2xl bg-brand-blue/5 p-3 text-brand-blue transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-brand-blue">
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-lg font-bold text-brand-blue">{metric.value}</p>
        <p className="mt-1 text-sm leading-6 text-brand-blue/70">{metric.label}</p>
      </div>
    );
  });

  const valueCards = aboutValues.map((value, index) => (
    <motion.article
      key={value.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="rounded-[1.75rem] border border-brand-blue/10 bg-white p-6 shadow-[0_24px_48px_rgba(10,25,47,0.05)]"
    >
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold/15 text-sm font-bold text-brand-gold">
        0{index + 1}
      </div>
      <h3 className="text-xl font-bold text-brand-blue">{value.title}</h3>
      <p className="mt-3 text-sm leading-7 text-brand-blue/75">{value.description}</p>
    </motion.article>
  ));

  return (
    <section id="about" className="relative overflow-hidden bg-[#f8fafc] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-8%] top-12 h-64 w-64 rounded-full bg-brand-gold/10 blur-[110px]" />
        <div className="absolute bottom-0 right-[-10%] h-72 w-72 rounded-full bg-brand-blue/[0.08] blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="About The Founder"
              title="A more thoughtful accounting partner for ambitious businesses."
              description="SB Accounting Office is built around clarity, precision, and calm execution. The focus is not only on compliance, but on giving founders and operators cleaner financial visibility so they can move with confidence."
            />

            <div className="space-y-5 text-sm leading-8 text-brand-blue/80 sm:text-base">
              <p>
                <span className="font-semibold text-brand-gold">
                  Sachin Baravaliya brings a grounded mix of corporate discipline and practical advisory.
                </span>{" "}
                That combination helps clients move through filings, audits, and tax decisions with less friction and more control.
              </p>
              <p>
                The approach is intentionally <span className="font-semibold text-brand-blue">hands-on, documentation-led, and tailored</span> to the pace of real businesses, especially those growing quickly and trying to stay compliant without losing momentum.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">{highlightElements}</ul>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className="group relative mx-auto max-w-md"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-gold/18 via-transparent to-brand-blue/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-brand-blue shadow-[0_28px_70px_rgba(10,25,47,0.22)]">
                <Image
                  src="/about.jpg"
                  alt="Portrait of Sachin Baravaliya"
                  width={900}
                  height={1100}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-brand-white">
                  <p className="text-xs uppercase tracking-[0.24em] text-brand-gold-light">Founder-led support</p>
                  <h3 className="mt-2 text-2xl font-bold">Sachin Baravaliya</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-brand-light-slate">
                    Chartered Accountant focused on reliable compliance and decision-ready financial support.
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-3">{metricCards}</div>
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">{valueCards}</div>
      </div>
    </section>
  );
}
