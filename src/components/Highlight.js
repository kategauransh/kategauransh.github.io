import { motion, useReducedMotion } from "framer-motion";

export default function Highlight({ children }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className="highlight">{children}</span>;

  return (
    <motion.span
      className="highlight"
      initial={{ backgroundSize: "0% 100%" }}
      whileInView={{ backgroundSize: "100% 100%" }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.2, 0.65, 0.3, 1], delay: 0.15 }}
    >
      {children}
    </motion.span>
  );
}
