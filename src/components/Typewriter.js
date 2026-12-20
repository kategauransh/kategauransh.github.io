import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function Typewriter({ text, speed = 45, className }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? text : "");

  useEffect(() => {
    if (reduce) {
      setShown(text);
      return;
    }
    let i = 0;
    setShown("");
    const id = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, reduce]);

  return (
    <span className={className} aria-label={text}>
      {shown}
      {!reduce && shown.length < text.length && <span className="caret" aria-hidden="true" />}
    </span>
  );
}
