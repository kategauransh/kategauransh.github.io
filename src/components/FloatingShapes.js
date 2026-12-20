import { useReducedMotion } from "framer-motion";

export default function FloatingShapes() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="floatingShapes" aria-hidden="true">
      <span className="shape shape1" />
      <span className="shape shape2" />
      <span className="shape shape3" />
    </div>
  );
}
