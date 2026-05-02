"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Landmark, Menu, X } from "lucide-react";

interface NavLink {
  name: string;
  sectionId: string;
}

interface NavButtonProps {
  isActive: boolean;
  label: string;
  onPress: () => void;
}

const NAV_LINKS: NavLink[] = [
  { name: "Home", sectionId: "hero" },
  { name: "About", sectionId: "about" },
  { name: "Services", sectionId: "services" },
  { name: "Reviews", sectionId: "reviews" },
  { name: "Contact", sectionId: "contact" },
];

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

function DesktopNavButton({ isActive, label, onPress }: NavButtonProps) {
  const buttonClassName = isActive
    ? "relative text-sm font-semibold text-brand-gold focus:outline-none"
    : "relative text-sm font-semibold text-brand-white/90 transition-colors duration-200 hover:text-brand-gold focus:outline-none";

  return (
    <button onClick={onPress} className={buttonClassName} type="button">
      {label}
      {isActive ? (
        <motion.span
          layoutId="active-nav-link"
          className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-brand-gold"
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
        />
      ) : null}
    </button>
  );
}

function MobileNavButton({ isActive, label, onPress }: NavButtonProps) {
  const buttonClassName = isActive
    ? "rounded-2xl border border-brand-gold/25 bg-white/[0.08] px-4 py-3 text-left text-base font-medium text-brand-gold"
    : "rounded-2xl border border-transparent px-4 py-3 text-left text-base font-medium text-brand-white/80 transition-colors duration-200 hover:text-brand-gold";

  return (
    <button onClick={onPress} className={buttonClassName} type="button">
      {label}
    </button>
  );
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSectionPress = useCallback((sectionId: string) => {
    scrollToSection(sectionId);
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  }, []);

  const handleLogoPress = useCallback(() => {
    handleSectionPress("hero");
  }, [handleSectionPress]);

  const handleConsultPress = useCallback(() => {
    handleSectionPress("contact");
  }, [handleSectionPress]);

  const handleMenuToggle = useCallback(() => {
    setMobileMenuOpen((currentValue) => !currentValue);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const syncActiveSectionFromScroll = useCallback(() => {
    const header = document.querySelector("header");
    const headerOffset = header instanceof HTMLElement ? header.offsetHeight : 0;
    const currentScrollLine = window.scrollY + headerOffset + 120;

    const matchedSection =
      NAV_LINKS.findLast((link) => {
        const section = document.getElementById(link.sectionId);
        if (!(section instanceof HTMLElement)) {
          return false;
        }

        return section.offsetTop <= currentScrollLine;
      })?.sectionId ?? "hero";

    setActiveSection(matchedSection);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.sectionId)).filter(
      (section): section is HTMLElement => section instanceof HTMLElement
    );

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((entryA, entryB) => entryB.intersectionRatio - entryA.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-38% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.5, 0.65],
      }
    );

    sections.forEach((section) => observer.observe(section));
    const syncFrame = window.requestAnimationFrame(syncActiveSectionFromScroll);

    return () => {
      window.cancelAnimationFrame(syncFrame);
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, [syncActiveSectionFromScroll]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        closeMobileMenu();
      }

      syncActiveSectionFromScroll();
    };

    const handleScroll = () => {
      syncActiveSectionFromScroll();
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [closeMobileMenu, syncActiveSectionFromScroll]);

  const desktopLinks = NAV_LINKS.map((link) => (
    <DesktopNavButton
      key={link.sectionId}
      isActive={activeSection === link.sectionId}
      label={link.name}
      onPress={() => handleSectionPress(link.sectionId)}
    />
  ));

  const mobileLinks = NAV_LINKS.map((link) => (
    <MobileNavButton
      key={link.sectionId}
      isActive={activeSection === link.sectionId}
      label={link.name}
      onPress={() => handleSectionPress(link.sectionId)}
    />
  ));

  const menuButtonLabel = mobileMenuOpen ? "Close menu" : "Open menu";
  const menuButtonIcon = mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />;
  const mobileMenuPanel = mobileMenuOpen ? (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden border-t border-white/10 bg-brand-blue md:hidden"
    >
      <div className="flex flex-col gap-3 px-6 py-5">
        {mobileLinks}
        <button
          onClick={handleConsultPress}
          className="mt-2 w-full rounded-full border border-brand-gold/20 bg-brand-gold px-5 py-3 text-sm font-bold text-brand-blue shadow-lg shadow-brand-gold/15 transition-all duration-200 hover:bg-brand-gold-light active:scale-[0.98] focus:outline-none"
          type="button"
        >
          Consult Now
        </button>
      </div>
    </motion.div>
  ) : null;

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-brand-blue/95 shadow-[0_12px_30px_rgba(10,25,47,0.3)] backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <button
          onClick={handleLogoPress}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Scroll to top"
          type="button"
        >
          <div className="rounded-xl bg-brand-gold p-2 text-brand-blue transition-colors duration-300 group-hover:bg-brand-gold-light">
            <Landmark className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-brand-white transition-colors duration-300 group-hover:text-brand-gold">
            SB Accounting
          </span>
        </button>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {desktopLinks}
          <button
            onClick={handleConsultPress}
            className="rounded-full border border-brand-gold/15 bg-brand-gold px-5 py-2.5 text-sm font-bold text-brand-blue shadow-lg shadow-brand-gold/15 transition-all duration-200 hover:bg-brand-gold-light hover:shadow-brand-gold/30 active:scale-[0.98] focus:outline-none"
            type="button"
          >
            Consult Now
          </button>
        </nav>

        <button
          className="p-2 text-brand-white transition-colors hover:text-brand-gold focus:outline-none md:hidden"
          onClick={handleMenuToggle}
          aria-label={menuButtonLabel}
          aria-expanded={mobileMenuOpen}
          type="button"
        >
          {menuButtonIcon}
        </button>
      </div>

      <AnimatePresence>{mobileMenuPanel}</AnimatePresence>
    </header>
  );
}
