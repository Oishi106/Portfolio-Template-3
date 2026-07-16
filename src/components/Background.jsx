import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Base soft gradient with depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, #F8FAFC 0%, #EFF4FB 45%, #F4F6FC 100%)",
        }}
      />

      {/* Subtle animated dot mesh */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(37,99,235,0.10) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/60" />

      {/* Blurred glowing gradient blobs */}
      <motion.div
        className="absolute -left-32 -top-20 h-[40rem] w-[40rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)" }}
        animate={{ x: [0, 70, 0], y: [0, 50, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-10rem] top-1/3 h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.16), transparent 70%)" }}
        animate={{ x: [0, -60, 0], y: [0, 40, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-8rem] left-1/3 h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.10), transparent 70%)" }}
        animate={{ y: [0, -40, 0], x: [0, 30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating thin lines for editorial feel */}
      <motion.div
        className="absolute left-0 top-1/4 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent"
        animate={{ opacity: [0.15, 0.4, 0.15] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <motion.div
        className="absolute left-0 top-2/3 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent"
        animate={{ opacity: [0.3, 0.12, 0.3] }}
        transition={{ duration: 11, repeat: Infinity }}
      />

      {/* Noise texture for premium grain */}
      <div className="absolute inset-0 bg-noise opacity-[0.02] mix-blend-multiply" />
    </div>
  );
}
