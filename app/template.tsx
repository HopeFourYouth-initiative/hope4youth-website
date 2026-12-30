"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Page transition: every page gently fades in when you navigate to it.
 * (Opacity only — no movement — so pinned scroll sections keep working.)
 */
export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Re-measure scroll animations once fonts have loaded and layout has settled
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    const t = window.setTimeout(refresh, 600);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
