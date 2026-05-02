"use client";

import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpenText,
  Building2,
  Calculator,
  ClipboardCheck,
  FileSearch,
  FileText,
  Globe,
  Landmark,
  Lightbulb,
  LineChart,
  Minus,
  Plus,
  Receipt,
  Scale,
  SearchCheck,
  Stamp,
} from "lucide-react";
import SectionHeading from "./section-heading";
import { services } from "@/lib/site-data";

const SERVICES_PER_PAGE = 4;

const serviceIcons = {
  "book-open-text": BookOpenText,
  "building-2": Building2,
  calculator: Calculator,
  "clipboard-check": ClipboardCheck,
  "file-search": FileSearch,
  "file-text": FileText,
  globe: Globe,
  landmark: Landmark,
  lightbulb: Lightbulb,
  "line-chart": LineChart,
  receipt: Receipt,
  scale: Scale,
  "search-check": SearchCheck,
  stamp: Stamp,
} as const;

interface ServiceCardProps {
  id: string;
  title: string;
  summary: string;
  details: string;
  highlights: string[];
  icon: keyof typeof serviceIcons;
  isExpanded: boolean;
  onToggle: (id: string) => void;
}

function ServiceCard({
  id,
  title,
  summary,
  details,
  highlights,
  icon,
  isExpanded,
  onToggle,
}: ServiceCardProps) {
  const Icon = serviceIcons[icon];
  const expandLabel = isExpanded ? "Show less" : "Show more";
  const ExpandIcon = isExpanded ? Minus : Plus;
  const highlightElements = highlights.map((item) => (
    <li
      key={item}
      className="rounded-full border border-brand-blue/10 bg-brand-blue/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue/80"
    >
      {item}
    </li>
  ));

  const mobileDetailsClassName = isExpanded
    ? "grid-rows-[1fr] opacity-100"
    : "grid-rows-[0fr] opacity-0";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45 }}
      className="group overflow-hidden rounded-[1.9rem] border border-brand-blue/10 bg-white shadow-[0_26px_50px_rgba(10,25,47,0.06)]"
    >
      <div className="relative h-full p-6 sm:p-7">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-brand-gold/[0.04] to-brand-blue/[0.04] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex rounded-2xl bg-brand-blue/5 p-3 text-brand-blue transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-brand-blue">
              <Icon className="h-5 w-5" />
            </div>
            <button
              type="button"
              onClick={() => onToggle(id)}
              className="inline-flex items-center gap-2 rounded-full border border-brand-blue/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-slate transition-colors duration-300 hover:border-brand-gold/35 hover:text-brand-blue md:hidden"
            >
              {expandLabel}
              <ExpandIcon className="h-3.5 w-3.5" />
            </button>
          </div>

          <h3 className="mt-5 text-xl font-bold leading-snug text-brand-blue">{title}</h3>
          <p className="mt-3 text-sm leading-7 text-brand-blue/80">{summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">{highlightElements}</div>

          <div className="mt-5 hidden flex-1 md:grid">
            <div className="overflow-hidden rounded-[1.4rem] border border-brand-blue/10 bg-brand-blue/[0.03] p-5 transition-all duration-300 group-hover:border-brand-gold/20 group-hover:bg-brand-gold/[0.08]">
              <p className="text-sm leading-7 text-brand-blue/75">{details}</p>
            </div>
          </div>

          <div className={`mt-5 grid transition-all duration-300 md:hidden ${mobileDetailsClassName}`}>
            <div className="overflow-hidden">
              <div className="rounded-[1.4rem] border border-brand-blue/10 bg-brand-blue/[0.03] p-4">
                <p className="text-sm leading-7 text-brand-blue/75">{details}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ServicesSection() {
  const [page, setPage] = useState(0);
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(services[0]?.id ?? null);

  const pageCount = Math.ceil(services.length / SERVICES_PER_PAGE);
  const pageIndexes = Array.from({ length: pageCount }, (_, index) => index);
  const startIndex = page * SERVICES_PER_PAGE;
  const pagedServices = services.slice(startIndex, startIndex + SERVICES_PER_PAGE);
  const serviceSectionDescription =
    "Each service is presented in smaller, easier-to-scan groups so mobile users can browse comfortably and still get enough detail to understand the value quickly.";

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
    setExpandedServiceId(services[nextPage * SERVICES_PER_PAGE]?.id ?? null);
  }, []);

  const handlePreviousPage = useCallback(() => {
    const previousPage = page === 0 ? pageCount - 1 : page - 1;
    handlePageChange(previousPage);
  }, [handlePageChange, page, pageCount]);

  const handleNextPage = useCallback(() => {
    const nextPage = page === pageCount - 1 ? 0 : page + 1;
    handlePageChange(nextPage);
  }, [handlePageChange, page, pageCount]);

  const handleToggleService = useCallback((serviceId: string) => {
    setExpandedServiceId((currentId) => (currentId === serviceId ? null : serviceId));
  }, []);

  const serviceCards = useMemo(
    () =>
      pagedServices.map((service) => (
        <ServiceCard
          key={service.id}
          id={service.id}
          title={service.title}
          summary={service.summary}
          details={service.details}
          highlights={service.highlights}
          icon={service.icon as keyof typeof serviceIcons}
          isExpanded={expandedServiceId === service.id}
          onToggle={handleToggleService}
        />
      )),
    [expandedServiceId, handleToggleService, pagedServices]
  );

  const pageButtons = pageIndexes.map((index) => {
    const isActive = index === page;
    const buttonClassName = isActive
      ? "h-11 min-w-11 rounded-full bg-brand-blue px-4 text-sm font-bold text-brand-white"
      : "h-11 min-w-11 rounded-full border border-brand-blue/10 bg-white px-4 text-sm font-bold text-brand-slate transition-colors duration-200 hover:border-brand-gold/30 hover:text-brand-blue";

    return (
      <button
        key={index}
        type="button"
        onClick={() => handlePageChange(index)}
        aria-label={`Show service page ${index + 1}`}
        aria-current={isActive ? "page" : undefined}
        className={buttonClassName}
      >
        {index + 1}
      </button>
    );
  });

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Service Section"
            title="High-value accounting and compliance support, organized for easy browsing."
            description={serviceSectionDescription}
          />
          <div className="flex items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={handlePreviousPage}
              className="inline-flex h-11 items-center justify-center rounded-full border border-brand-blue/10 bg-white px-5 text-sm font-semibold text-brand-blue transition-colors duration-200 hover:border-brand-gold/30 hover:text-brand-gold"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={handleNextPage}
              className="inline-flex h-11 items-center justify-center rounded-full bg-brand-blue px-5 text-sm font-semibold text-brand-white transition-colors duration-200 hover:bg-brand-blue-light"
            >
              Next
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">{serviceCards}</div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{pageButtons}</div>
      </div>
    </section>
  );
}
