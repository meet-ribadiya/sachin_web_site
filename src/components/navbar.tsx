"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Landmark, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", sectionId: "hero" },
  { name: "About", sectionId: "about" },
  { name: "Services", sectionId: "services" },
  { name: "Reviews", sectionId: "reviews" },
  { name: "Contact", sectionId: "contact" },
];

// ✅ Smooth scroll
function scrollToSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const header = document.querySelector("header");
  const offset = header instanceof HTMLElement ? header.offsetHeight : 80;

  const top =
    section.getBoundingClientRect().top + window.scrollY - offset - 10;

  window.scrollTo({
    top,
    behavior: "smooth",
  });
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // ✅ FIXED active tracking using scroll (MOST RELIABLE)
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector("header");
      const offset = header instanceof HTMLElement ? header.offsetHeight : 80;

      const scrollPosition = window.scrollY + offset + 50;

      let currentSection = "hero";

      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.sectionId);
        if (!section) continue;

        if (section.offsetTop <= scrollPosition) {
          currentSection = link.sectionId;
        }
      }

      setActiveSection(currentSection);

      // progress bar
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      setScrollProgress((window.scrollY / totalHeight) * 100);
    };

    handleScroll(); // initial run

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Mobile safe click
  const handleSectionPress = useCallback((sectionId: string) => {
    setMobileMenuOpen(false);

    setTimeout(() => {
      scrollToSection(sectionId);
    }, 120);
  }, []);

  const NavButton = ({
    label,
    sectionId,
  }: {
    label: string;
    sectionId: string;
  }) => {
    const isActive = activeSection === sectionId;

    return (
      <button
        onClick={() => handleSectionPress(sectionId)}
        className={`relative text-sm font-semibold transition ${isActive
            ? "text-brand-gold"
            : "text-brand-white/80 hover:text-brand-gold"
          }`}
      >
        {label}
        {isActive && (
          <motion.span
            layoutId="nav-indicator"
            className="absolute -bottom-1 left-0 right-0 h-[2px] bg-brand-gold rounded-full"
          />
        )}
      </button>
    );
  };

  return (
    <>
      {/* 🔥 Scroll Progress */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-[60]">
        <div
          className="h-full bg-brand-gold transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="fixed top-0 z-50 w-full bg-brand-blue/95 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          {/* LOGO */}
          <button
            onClick={() => handleSectionPress("hero")}
            className="flex items-center gap-3 group"
          >
            <div className="bg-brand-gold p-2 rounded-xl text-brand-blue group-hover:scale-110 transition">
              <Landmark />
            </div>
            <span className="text-white font-bold tracking-tight">
              SB Accounting
            </span>
          </button>

          {/* DESKTOP */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <NavButton
                key={link.sectionId}
                label={link.name}
                sectionId={link.sectionId}
              />
            ))}
          </nav>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMobileMenuOpen((p) => !p)}
            className="md:hidden text-white"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* 🔥 IMPROVED MOBILE MENU */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden px-4 pb-6"
            >
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl p-4 flex flex-col gap-2">
                {NAV_LINKS.map((link, i) => {
                  const isActive = activeSection === link.sectionId;

                  return (
                    <motion.button
                      key={link.sectionId}
                      onClick={() => handleSectionPress(link.sectionId)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl transition ${isActive
                          ? "bg-brand-gold/10 text-brand-gold"
                          : "text-white/80 hover:bg-white/10"
                        }`}
                    >
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="w-2 h-2 bg-brand-gold rounded-full" />
                      )}
                    </motion.button>
                  );
                })}

                {/* CTA */}
                <button
                  onClick={() => handleSectionPress("contact")}
                  className="mt-3 w-full bg-brand-gold text-brand-blue font-semibold py-3 rounded-xl shadow hover:scale-[1.02] transition"
                >
                  Consult Now
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}