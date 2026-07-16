import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import { certifications } from "../data/portfolio";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 md:py-32">
      <div className="container-px">
        <SectionHeading index="06" subtitle="Certifications" title="Credentials earned." />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.id}
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/20 hover:shadow-[0_20px_50px_-20px_rgba(37,99,235,0.35)]"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                <FiExternalLink className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>

              <div className="mt-8">
                <h3 className="font-heading text-lg font-medium leading-snug text-accent">{cert.title}</h3>
                <p className="mt-2 text-sm text-muted">{cert.issuer}</p>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-muted">{cert.year}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary transition-transform duration-300 group-hover:scale-150" />
              </div>

              {/* hover accent line */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
