// components/ScrollFadeIn.js
"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function ScrollFadeIn({ children, delay = 0 }) {
  const { ref, inView } = useInView({
    triggerOnce: true, // animate only once
    threshold: 0.1,     // % of element visible before triggering
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
