"use client";

import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site-data";

export default function FloatingCallButton() {
  return (
    <a
      href={PHONE_HREF}
      aria-label={`Call ${PHONE_DISPLAY}`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full border border-brand-gold/20 bg-brand-blue px-4 py-3 text-sm font-semibold text-brand-white shadow-[0_18px_40px_rgba(10,25,47,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-blue-light hover:shadow-[0_22px_48px_rgba(10,25,47,0.38)] active:translate-y-0 sm:bottom-6 sm:right-6"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold text-brand-blue shadow-inner">
        <Phone className="h-4 w-4" />
      </span>
      <span className="hidden sm:block">Call Us</span>
    </a>
  );
}
