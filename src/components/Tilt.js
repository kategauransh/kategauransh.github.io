import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function Tilt({ children, className, max = 8 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const onMove = (e) => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setStyle({
      transform: `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`,
    });
  };

  const onLeave = () => setStyle({ transform: "perspective(900px) rotateX(0deg) rotateY(0deg)" });

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, transition: "transform 0.2s ease" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
}
