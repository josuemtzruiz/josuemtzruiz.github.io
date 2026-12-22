"use client";
import { motion } from "motion/react";
import { usePreloader } from ".";

/**
 * Progress of the 3D keyboard, in the corner. It never covers the page: the
 * content is already readable while the scene loads behind it.
 */
export default function Loader() {
  const { loadingPercent } = usePreloader();

  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.75, transition: { duration: 0.4 } }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      className="pointer-events-none fixed bottom-6 right-6 z-[60] w-[4ch] text-right font-display text-3xl tabular-nums text-foreground md:bottom-8 md:right-10 md:text-6xl"
    >
      {loadingPercent}%
    </motion.div>
  );
}
