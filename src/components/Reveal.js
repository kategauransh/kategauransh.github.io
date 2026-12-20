import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, delay = 0, y = 24, className, as, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = as ? motion[as] : motion.div;

  if (reduce) {
    const Plain = as || "div";
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.65, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
