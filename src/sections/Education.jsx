import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="container-px">
        <SectionHeading index="04" subtitle="Education" title="Where I studied." />

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {education.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex md:items-center ${left ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Node */}
                  <div className="absolute left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background md:left-1/2" />

                  <div className="ml-12 md:ml-0 md:w-1/2 md:px-10">
                    <div className="card-surface p-6 hover:-translate-y-1 hover:border-accent/20 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.35)]">
                      <span className="eyebrow">{item.period}</span>
                      <h3 className="mt-3 font-heading text-xl font-medium text-accent">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-primary">{item.place}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
