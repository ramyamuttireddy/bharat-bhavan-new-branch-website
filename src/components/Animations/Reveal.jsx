import { motion, useReducedMotion } from "framer-motion";

const variants = {
  up: { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -22 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 22 }, visible: { opacity: 1, x: 0 } },
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
};

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.55,
  className = "",
}) {
  const reduceMotion = useReducedMotion();
  const selected = variants[direction] || variants.up;

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16, margin: "0px 0px -45px 0px" }}
      variants={reduceMotion ? undefined : selected}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
