import { motion } from "framer-motion";

// Pre-generated particles for gentle floating dots
const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1.5 + Math.random() * 2.5,
  duration: 14 + Math.random() * 16,
  delay: Math.random() * 8,
  drift: (Math.random() - 0.5) * 40,
  color: ["#2563EB", "#4F46E5", "#06B6D4"][i % 3],
}));

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Layer 1 — Base deep navy gradient with smooth color transitions */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #07111F 0%, #0A1830 30%, #0B1B3A 55%, #081428 85%, #07111F 100%)",
        }}
      />

      {/* Layer 2 — Ultra-subtle animated dot mesh, barely visible, slow drift */}
      <div
        className="absolute inset-0 bg-dot-mesh opacity-[0.35] animate-drift-mesh"
        style={{ maskImage: "radial-gradient(ellipse at center, black 30%, transparent 85%)", WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 85%)" }}
      />

      {/* Layer 3 — Faint grid lines for futuristic feel */}
      <div
        className="absolute inset-0 bg-grid-dark opacity-40"
        style={{ maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)" }}
      />

      {/* Layer 4 — Large blurred gradient blobs in corners (5–15% opacity) */}
      <motion.div
        className="absolute -left-40 -top-32 h-[42rem] w-[42rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.14), transparent 70%)" }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-44 top-1/4 h-[38rem] w-[38rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(79,70,229,0.12), transparent 70%)" }}
        animate={{ x: [0, -55, 0], y: [0, 35, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10rem] left-1/4 h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.10), transparent 70%)" }}
        animate={{ y: [0, -45, 0], x: [0, 25, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-1/4 top-[-8rem] h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.08), transparent 70%)" }}
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Layer 5 — Soft radial light effects behind key sections (Hero top, Projects mid, Contact bottom) */}
      <div
        className="absolute inset-x-0 top-0 h-[80vh]"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(37,99,235,0.10), transparent 70%)" }}
      />
      <div
        className="absolute inset-x-0 top-[45%] h-[60vh]"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(79,70,229,0.07), transparent 70%)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[70vh]"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(6,182,212,0.08), transparent 70%)" }}
      />

      {/* Layer 6 — Floating glowing particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            opacity: 0.5,
          }}
          animate={{ y: [0, -30, 0], x: [0, p.drift, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Layer 7 — Soft glassmorphism veil for depth in mid-sections */}
      <div
        className="absolute inset-x-0 top-[30%] h-[40vh] bg-white/[0.015] backdrop-blur-[2px]"
        style={{ maskImage: "linear-gradient(to bottom, transparent, black 40%, black 60%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, transparent, black 40%, black 60%, transparent)" }}
      />

      {/* Layer 8 — Noise/grain texture so background never feels flat */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay" />

      {/* Layer 9 — Vignette for focus + premium depth */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(7,17,31,0.5) 100%)" }}
      />
    </div>
  );
}
