import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import TiltCard from "../components/TiltCard";
import useCountUp from "../hooks/useCountUp";
import { aboutCards, aboutStats } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-px">
        <SectionHeading index="01" subtitle="About" title="A quick portrait." />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {aboutCards.map((card, i) => (
            <AboutCard key={card.id} card={card} index={i} />
          ))}
        </div>

        {/* Animated statistics */}
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {aboutStats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutCard({ card, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={card.span}
    >
      <TiltCard className="h-full">
        <div className="card-surface group h-full p-6 hover:-translate-y-1 hover:border-accent/20 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.35)]">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-heading text-lg font-medium text-accent">{card.title}</h3>
            <span className="font-mono text-xs text-muted">0{index + 1}</span>
          </div>

          {card.body && <p className="text-sm leading-relaxed text-muted">{card.body}</p>}

          {card.items && card.id !== "strengths" && (
            <ul className="space-y-2">
              {card.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          {card.items && card.id === "strengths" &&
            card.items.map((item) => (
              <div key={item.label} className="mb-3 border-l-2 border-primary/30 pl-3">
                <p className="text-sm font-medium text-accent">{item.label}</p>
                <p className="text-xs text-muted">{item.value}</p>
              </div>
            ))}
        </div>
      </TiltCard>
    </motion.div>
  );
}

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const value = useCountUp(stat.value, { start: inView });
  const [done, setDone] = useState(false);
  if (inView && !done) setDone(true);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="card-surface p-6 text-center hover:border-accent/20"
    >
      <p className="font-heading text-4xl font-semibold text-accent md:text-5xl">
        {value}
        <span className="text-primary">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-xs uppercase tracking-wider text-muted">{stat.label}</p>
    </motion.div>
  );
}
