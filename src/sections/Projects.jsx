import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiStar } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container-px">
        <SectionHeading index="03" subtitle="Work" title="Selected projects." />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_30px_70px_-30px_rgba(37,99,235,0.35)]"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-accent/70 via-accent/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />

        {project.featured && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-accent/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            <FiStar className="text-amber-300" />
            Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg font-semibold leading-snug text-accent">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.description}</p>

        {/* Tech pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted transition-colors duration-300 group-hover:border-primary/20 group-hover:text-accent"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex items-center gap-3 pt-1">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="group/btn inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-medium text-white transition-all duration-300 hover:bg-primary hover:shadow-[0_8px_20px_rgba(37,99,235,0.3)]"
          >
            Live Demo
            <FiExternalLink className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="group/btn inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-accent transition-all duration-300 hover:border-accent hover:bg-background"
          >
            <FiGithub className="transition-transform duration-300 group-hover/btn:rotate-12" />
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
