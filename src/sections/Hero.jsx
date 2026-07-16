import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import { profile, heroLabels } from "../data/portfolio";

const phrases = [
  "a Computer Science & Engineering student.",
  "a builder of thoughtful software.",
  "a designer who codes.",
  "an open-source contributor.",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    let timeout;
    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && text === "") {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) =>
            deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
          );
        },
        deleting ? 35 : 55
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIdx]);

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden pt-32 md:pt-40">
      {/* Animated background typography */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 select-none font-heading text-[28vw] font-bold leading-none text-white/[0.03]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        CSE
      </motion.span>

      <div className="container-px grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
        {/* Left: editorial headline */}
        <div className="md:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow"
          >
            <span className="h-px w-8 bg-primary" />
            Portfolio — 2026
          </motion.div>

          <h1 className="mt-6 text-display-2xl font-semibold leading-[0.92] text-accent">
            <AnimatedWord delay={0.1}>Aryan</AnimatedWord>
            <br />
            <AnimatedWord delay={0.22} className="text-primary">
              Sharma
            </AnimatedWord>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-8 max-w-xl text-lg text-muted"
          >
            I'm <span className="text-accent">{text}</span>
            <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-primary align-middle animate-pulse" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mt-6 max-w-md text-sm leading-relaxed text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => window.__lenis?.scrollTo("#projects") || document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary group"
            >
              View work
              <FiArrowDownRight className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <a href={profile.resumeUrl} download className="btn-ghost group">
              <FiDownload className="transition-transform group-hover:translate-y-0.5" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right: asymmetrical portrait frame + floating labels */}
        <div className="md:col-span-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-6 w-full max-w-[18rem] md:mt-16"
          >
            <div className="relative aspect-[3/4] -rotate-2 rounded-[2rem] border border-white/10 bg-white/[0.04] p-2 shadow-[0_30px_80px_-20px_rgba(37,99,235,0.35)] backdrop-blur-md">
              <img
                src={profile.portrait}
                alt={profile.name}
                loading="eager"
                className="h-full w-full rounded-[1.5rem] object-cover"
              />
              <div className="absolute -bottom-4 -left-4 rounded-2xl border border-white/10 bg-[#0C1A2E]/80 px-4 py-2 text-xs font-medium text-accent shadow-lg backdrop-blur-md">
                {profile.location}
              </div>
            </div>

            {/* Floating labels */}
            {heroLabels.map((label, i) => (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.12, duration: 0.5, ease: "backOut" }}
                className="absolute rounded-full border border-border bg-surface/90 px-3 py-1 text-xs font-medium text-accent shadow-sm backdrop-blur-md"
                style={{
                  top: `${[6, 30, 58, 78, 46][i]}%`,
                  left: `${[-18, 92, -22, 88, 50][i]}%`,
                }}
              >
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                {label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-20 overflow-hidden border-y border-border py-4">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center gap-10">
              {["React", "Node", "TypeScript", "C++", "Python", "Docker", "PostgreSQL", "GSAP", "Framer Motion", "Tailwind"].map(
                (t) => (
                  <span key={t + dup} className="font-heading text-2xl font-medium text-accent/40">
                    {t} <span className="text-primary">✦</span>
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedWord({ children, delay = 0, className = "" }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}
