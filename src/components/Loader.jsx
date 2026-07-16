import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

export default function Loader({ onDone }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07111F] text-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => onDone?.()}
    >
      <div className="overflow-hidden">
        <motion.span
          className="block font-heading text-5xl font-semibold tracking-tight md:text-7xl"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.firstName}
        </motion.span>
      </div>
      <div className="mt-6 h-px w-44 overflow-hidden bg-white/15">
        <motion.div
          className="h-full bg-white"
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </div>
      <motion.p
        className="mt-5 text-xs uppercase tracking-[0.3em] text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Loading portfolio
      </motion.p>
    </motion.div>
  );
}
