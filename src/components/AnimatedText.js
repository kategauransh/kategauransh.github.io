import { motion } from "framer-motion";

const quote = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.5, ease: [0.2, 0.65, 0.3, 1] } },
};

export default function AnimatedText({ text, className }) {
  const words = text.split(" ");

  return (
    <span className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} style={{ display: "inline-block", overflow: "hidden" }}>
          <motion.span
            variants={quote}
            initial="initial"
            animate="animate"
            style={{ display: "inline-block" }}
            aria-hidden="true"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
