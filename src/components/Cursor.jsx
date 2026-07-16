import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.6 });

  const trail = useRef([]);
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) {
      setHidden(true);
      return;
    }

    let lastBubble = 0;
    function onMove(e) {
      x.set(e.clientX);
      y.set(e.clientY);

      const now = performance.now();
      if (now - lastBubble > 45) {
        lastBubble = now;
        const id = now + Math.random();
        trail.current.push({ id, x: e.clientX, y: e.clientY });
        setBubbles((prev) => [...prev.slice(-10), { id, x: e.clientX, y: e.clientY }]);
        setTimeout(() => {
          setBubbles((prev) => prev.filter((b) => b.id !== id));
        }, 600);
      }
    }

    function onOver(e) {
      if (e.target.closest("a, button, [data-cursor='hover']")) setHovering(true);
      else setHovering(false);
    }

    function onLeave() {
      setHidden(true);
    }
    function onEnter() {
      setHidden(false);
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [x, y]);

  if (hidden) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {bubbles.map((b) => (
        <motion.span
          key={b.id}
          initial={{ opacity: 0.5, scale: 1 }}
          animate={{ opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute h-2 w-2 rounded-full bg-primary/40"
          style={{ left: b.x - 4, top: b.y - 4 }}
        />
      ))}

      <motion.div
        className="absolute h-9 w-9 rounded-full border border-primary/70"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 1.6 : 1, borderColor: hovering ? "#2563eb" : "rgba(37,99,235,0.5)" }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
      <motion.div
        className="absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.2)]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 0.4 : 1 }}
      />
    </div>
  );
}
