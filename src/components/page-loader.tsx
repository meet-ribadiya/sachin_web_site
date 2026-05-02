"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Landmark } from "lucide-react";

const INITIAL_LOAD_MS = 1350;

export default function PageLoader() {
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsInitialLoading(false);
    }, INITIAL_LOAD_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  const overlay = isInitialLoading ? (
    <motion.div
      key="page-loader-overlay"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-brand-blue"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/[0.08] blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center gap-5"
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="rounded-2xl bg-brand-gold p-3 text-brand-blue shadow-[0_14px_30px_rgba(212,175,55,0.22)]"
          >
            <Landmark className="h-7 w-7" />
          </motion.div>
          <div>
            <span className="block text-2xl font-bold tracking-tight text-brand-white">
              SB Accounting
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold-light">
              Premium financial services
            </span>
          </div>
        </div>

        <div className="h-[3px] w-52 overflow-hidden rounded-full bg-white/10">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold"
          />
        </div>
      </motion.div>
    </motion.div>
  ) : null;

  return <AnimatePresence>{overlay}</AnimatePresence>;
}
