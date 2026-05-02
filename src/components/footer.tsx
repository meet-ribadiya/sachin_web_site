import { Landmark, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  OFFICE_LOCATION,
  PHONE_DISPLAY,
  PHONE_HREF,
  footerSectionLinks,
  footerServiceLinks,
} from "@/lib/site-data";

export default function Footer() {
  const quickLinkItems = footerSectionLinks.map((link) => (
    <li key={link.href}>
      <Link
        href={link.href}
        className="text-sm text-brand-light-slate transition-colors duration-200 hover:text-brand-gold"
      >
        {link.label}
      </Link>
    </li>
  ));

  const serviceLinkItems = footerServiceLinks.map((link) => (
    <li key={link.label}>
      <Link
        href={link.href}
        className="text-sm text-brand-light-slate transition-colors duration-200 hover:text-brand-gold"
      >
        {link.label}
      </Link>
    </li>
  ));

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-brand-blue pt-16 text-brand-white sm:pt-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-brand-gold/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-brand-teal/10 blur-[140px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div className="space-y-5">
            <Link href="/#hero" className="inline-flex items-center gap-3">
              <span className="inline-flex rounded-xl bg-brand-gold p-2 text-brand-blue">
                <Landmark className="h-5 w-5" />
              </span>
              <span className="text-2xl font-bold tracking-tight text-brand-white">SB Accounting</span>
            </Link>
            <p className="max-w-md text-sm leading-7 text-brand-light-slate">
              A premium, founder-friendly accounting practice focused on audit, taxation, advisory,
              and compliance support with a calm, high-trust client experience.
            </p>
            <Link
              href="/#contact"
              className="inline-flex rounded-full border border-brand-gold/20 bg-brand-gold px-5 py-3 text-sm font-bold text-brand-blue transition-colors duration-200 hover:bg-brand-gold-light"
            >
              Book a consultation
            </Link>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-gold-light">Explore</h3>
            <ul className="mt-5 space-y-3">{quickLinkItems}</ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-gold-light">Popular services</h3>
            <ul className="mt-5 space-y-3">{serviceLinkItems}</ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-gold-light">Contact details</h3>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-sm text-brand-light-slate">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                <span>{OFFICE_LOCATION}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-brand-light-slate">
                <Mail className="h-5 w-5 shrink-0 text-brand-gold" />
                <a href={EMAIL_HREF} className="transition-colors duration-200 hover:text-brand-gold">
                  {EMAIL_ADDRESS}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-brand-light-slate">
                <Phone className="h-5 w-5 shrink-0 text-brand-gold" />
                <a href={PHONE_HREF} className="transition-colors duration-200 hover:text-brand-gold">
                  {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 text-sm text-brand-light-slate sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SB Accounting Office. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/#hero" className="transition-colors duration-200 hover:text-brand-gold">
              Back to top
            </Link>
            <Link href="/#contact" className="transition-colors duration-200 hover:text-brand-gold">
              Contact now
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
