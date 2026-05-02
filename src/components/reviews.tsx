"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import SectionHeading from "./section-heading";
import { reviews } from "@/lib/site-data";

function ReviewCard({
  company,
  content,
  name,
  rating,
  role,
}: (typeof reviews)[number]) {
  const stars = Array.from({ length: rating }, (_, index) => (
    <Star key={index} className="h-4 w-4 fill-brand-gold text-brand-gold" />
  ));
  const initial = name.charAt(0);

  return (
    <article className="group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-[0_24px_60px_rgba(10,25,47,0.18)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-brand-gold/[0.06] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex gap-1">{stars}</div>
          <Quote className="h-8 w-8 text-brand-gold/30" />
        </div>

        <p className="flex-1 text-sm leading-7 text-brand-white/85 sm:text-base">
          &ldquo;{content}&rdquo;
        </p>

        <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/15 text-sm font-bold text-brand-gold">
            {initial}
          </div>
          <div>
            <h3 className="font-bold text-brand-white">{name}</h3>
            <p className="text-sm text-brand-gold-light">
              {role} | {company}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviewCount = reviews.length;

  const handlePrevious = useCallback(() => {
    setActiveIndex((currentIndex) => (currentIndex === 0 ? reviewCount - 1 : currentIndex - 1));
  }, [reviewCount]);

  const handleNext = useCallback(() => {
    setActiveIndex((currentIndex) => (currentIndex + 1) % reviewCount);
  }, [reviewCount]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % reviewCount);
    }, 5200);

    return () => {
      window.clearInterval(timer);
    };
  }, [reviewCount]);

  const reviewCards = useMemo(
    () => {
      const primaryReview = reviews[activeIndex];
      const secondaryReview = reviews[(activeIndex + 1) % reviewCount];
      const visibleReviews = [primaryReview, secondaryReview];

      return (
      visibleReviews.map((review, index) => {
        const wrapperClassName = index === 1 ? "hidden md:block" : "block";

        return (
          <motion.div
            key={`${review.id}-${index}`}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className={wrapperClassName}
          >
            <ReviewCard {...review} />
          </motion.div>
        );
      })
      );
    },
    [activeIndex, reviewCount]
  );

  const indicatorButtons = reviews.map((review, index) => {
    const isActive = index === activeIndex;
    const buttonClassName = isActive
      ? "h-2.5 w-8 rounded-full bg-brand-gold"
      : "h-2.5 w-2.5 rounded-full bg-white/30 transition-colors duration-200 hover:bg-white/50";

    return (
      <button
        key={review.id}
        type="button"
        onClick={() => setActiveIndex(index)}
        aria-label={`Show testimonial ${index + 1}`}
        className={buttonClassName}
      />
    );
  });

  return (
    <section id="reviews" className="relative overflow-hidden bg-brand-blue py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-brand-gold/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-brand-teal/10 blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Client Reviews"
            title="Proof that feels credible, polished, and easy to browse."
            description="Testimonials rotate automatically for a smooth reading rhythm, while manual controls keep the experience easy for users who want to browse at their own pace."
            theme="dark"
          />

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <button
              type="button"
              onClick={handlePrevious}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-brand-white transition-colors duration-200 hover:border-brand-gold/30 hover:text-brand-gold"
              aria-label="Previous review"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-brand-white transition-colors duration-200 hover:border-brand-gold/30 hover:text-brand-gold"
              aria-label="Next review"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="mt-10 grid gap-5 md:grid-cols-2"
          >
            {reviewCards}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-3">{indicatorButtons}</div>
      </div>
    </section>
  );
}
