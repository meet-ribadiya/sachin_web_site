"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "./section-heading";
import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  OFFICE_LOCATION,
  PHONE_DISPLAY,
  PHONE_HREF,
  services,
} from "@/lib/site-data";

const quickContactItems = [
  {
    id: "phone",
    label: "Call for a quick discussion",
    value: PHONE_DISPLAY,
    href: PHONE_HREF,
    icon: Phone,
  },
  {
    id: "email",
    label: "Share your requirement by email",
    value: EMAIL_ADDRESS,
    href: EMAIL_HREF,
    icon: Mail,
  },
  {
    id: "location",
    label: "Serving clients from",
    value: OFFICE_LOCATION,
    href: "https://maps.google.com/?q=Ahmedabad%2C%20Gujarat%2C%20India",
    icon: MapPin,
  },
];

const FORM_EMAIL_ADDRESS = "SB@gmail.com";

export default function ContactSection() {
  const [submissionMessage, setSubmissionMessage] = useState("");
  const consultationDescription =
    "The contact experience is intentionally simple: clear contact options, a short form, and strong mobile readability so users can convert without friction.";
  const requestDescription =
    "This form is kept intentionally short so users on mobile can finish it quickly.";
  const serviceOptions = services.map((service) => (
    <option key={service.id} value={service.id}>
      {service.title}
    </option>
  ));

  const quickContactCards = quickContactItems.map((item, index) => {
    const Icon = item.icon;

    return (
      <motion.a
        key={item.id}
        href={item.href}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.45, delay: index * 0.08 }}
        className="group rounded-[1.75rem] border border-brand-blue/10 bg-white p-5 shadow-[0_24px_50px_rgba(10,25,47,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/25"
      >
        <div className="flex items-start gap-4">
          <div className="inline-flex rounded-2xl bg-brand-blue/5 p-3 text-brand-blue transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-brand-blue">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-slate">{item.label}</p>
            <p className="mt-2 text-base font-bold text-brand-blue">{item.value}</p>
          </div>
        </div>
      </motion.a>
    );
  });

  const handleFormSubmit = useCallback((event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      setSubmissionMessage("Please complete all required fields before submitting.");
      return;
    }

    const formData = new FormData(form);
    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const serviceNeeded = String(formData.get("serviceNeeded") ?? "").trim();
    const preferredContact = String(formData.get("preferredContact") ?? "").trim();
    const requirement = String(formData.get("requirement") ?? "").trim();

    const subject = `Consultation Request - ${fullName}`;
    const bodyLines = [
      `Full Name: ${fullName}`,
      `Email Address: ${email}`,
      `Service Needed: ${serviceNeeded || "Not specified"}`,
      `Preferred Contact: ${preferredContact || "Not specified"}`,
      "",
      "Requirement:",
      requirement,
    ];
    const body = bodyLines.join("\n");
    const mailtoHref = `mailto:${FORM_EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmissionMessage("Your email app is opening with the consultation details.");
    window.location.href = mailtoHref;
    form.reset();
  }, []);

  const submissionMessageElement = submissionMessage ? (
    <p className="rounded-2xl border border-brand-gold/20 bg-brand-gold/[0.08] px-4 py-3 text-sm font-medium text-brand-blue">
      {submissionMessage}
    </p>
  ) : null;

  return (
    <section id="contact" className="bg-[#f8fafc] py-20 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Contact Us"
              title="Designed to make the next step feel easy."
              description={consultationDescription}
            />

            <div className="grid gap-4">{quickContactCards}</div>

            <div className="rounded-[2rem] bg-brand-blue p-6 text-brand-white shadow-[0_28px_60px_rgba(10,25,47,0.18)]">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-light">
                Quick response style
              </p>
              <h3 className="mt-3 text-2xl font-bold">Best for founders who prefer clarity over back-and-forth.</h3>
              <p className="mt-3 text-sm leading-7 text-brand-light-slate">
                Share the requirement, expected timeline, and the type of support you need. That makes the first conversation much more productive.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-brand-blue/10 bg-white p-6 shadow-[0_28px_60px_rgba(10,25,47,0.06)] sm:p-8"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-brand-blue">Request a consultation</h3>
              <p className="mt-3 text-sm leading-7 text-brand-slate">{requestDescription}</p>
            </div>

            <form className="space-y-5" onSubmit={handleFormSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-blue">Full name</span>
                  <input
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your name"
                    className="form-field w-full"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-blue">Email address</span>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="form-field w-full"
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-blue">Service needed</span>
                  <select name="serviceNeeded" className="form-field w-full">
                    <option value="">Select a service</option>
                    {serviceOptions}
                  </select>
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-semibold text-brand-blue">Preferred contact</span>
                  <select name="preferredContact" className="form-field w-full">
                    <option value="">Choose one</option>
                    <option value="phone">Phone call</option>
                    <option value="email">Email</option>
                    <option value="either">Either is fine</option>
                  </select>
                </label>
              </div>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-brand-blue">Brief requirement</span>
                <textarea
                  name="requirement"
                  rows={5}
                  required
                  placeholder="Tell us what you need help with."
                  className="form-field form-field-textarea w-full"
                />
              </label>

              {submissionMessageElement}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-blue px-6 py-4 text-sm font-bold text-brand-white shadow-[0_18px_34px_rgba(10,25,47,0.18)] transition-all duration-300 hover:bg-brand-blue-light"
              >
                Send your request
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
