import { motion } from "framer-motion";
import {
  SiJavascript, SiTypescript, SiReact, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPostgresql,
  SiGit, SiDocker, SiLinux,
} from "react-icons/si";
import SectionHeading from "../components/SectionHeading";
import { skillCategories } from "../data/portfolio";

const iconMap = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  Tailwind: SiTailwindcss,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  PostgreSQL: SiPostgresql,
  Git: SiGit,
  Docker: SiDocker,
  Linux: SiLinux,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="container-px">
        <SectionHeading index="02" subtitle="Skills" title="Tools of the trade." />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ category, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={category.span}
    >
      <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.35)]">
        {/* Border animation glow */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ boxShadow: "inset 0 0 0 1px rgba(37,99,235,0.4)" }} />

        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-heading text-xl font-medium text-accent">{category.title}</h3>
          <span className="font-mono text-xs text-muted">0{index + 1}</span>
        </div>

        <div className="space-y-5">
          {category.skills.map((skill, i) => {
            const Icon = iconMap[skill.name];
            return (
              <div key={skill.name} className="group/skill">
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-2.5 text-sm font-medium text-accent">
                    {Icon && (
                      <span className="text-muted transition-all duration-300 group-hover/skill:scale-125 group-hover/skill:text-primary">
                        <Icon />
                      </span>
                    )}
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs text-muted">{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
