import { FiArrowUpRight } from "react-icons/fi";
import { profile } from "../data/portfolio";

const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <div className="container-px py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-heading text-5xl font-semibold leading-none text-accent md:text-7xl">
              Let's talk.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-flex items-center gap-2 text-lg text-muted transition-colors hover:text-primary"
            >
              {profile.email}
              <FiArrowUpRight />
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-2">
              {nav.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => window.__lenis?.scrollTo(`#${n.id}`) || document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="space-y-2">
              <li><a href={profile.github} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-accent">GitHub</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-accent">LinkedIn</a></li>
              <li><a href={profile.twitter} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-accent">Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 md:flex-row md:items-center">
          <p className="text-xs text-muted">
            © {year} {profile.name}. Designed & built with care.
          </p>
          <p className="text-xs text-muted">
            React · Vite · Tailwind · Framer Motion · Lenis
          </p>
        </div>
      </div>

      {/* Oversized name */}
      <div className="pointer-events-none select-none overflow-hidden">
        <p className="-mb-6 whitespace-nowrap text-center font-heading text-[22vw] font-bold leading-none text-accent/[0.04] md:-mb-10">
          {profile.firstName.toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
