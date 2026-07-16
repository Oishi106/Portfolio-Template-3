import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { profile } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";

const links = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(links.map((l) => l.id));

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function go(id) {
    setOpen(false);
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(`#${id}`, { offset: -80 });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      >
        <nav
          className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 md:px-6 ${
            scrolled
              ? "border-white/10 bg-[#0C1A2E]/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
              : "border-white/[0.06] bg-white/[0.03] backdrop-blur-md"
          }`}
        >
          <button
            onClick={() => go("hero")}
            className="font-heading text-sm font-semibold tracking-tight text-accent"
          >
            {profile.firstName}
            <span className="text-primary">.</span>
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    active === l.id ? "text-accent" : "text-muted hover:text-accent"
                  }`}
                >
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-primary/10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => go("contact")}
            className="hidden rounded-full bg-primary px-4 py-2 text-xs font-medium text-white transition-all hover:bg-secondary hover:shadow-[0_8px_20px_rgba(37,99,235,0.4)] md:inline-flex"
          >
            Let's talk
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label="Menu"
          >
            <span className={`h-px w-5 bg-accent transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-accent transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </button>
        </nav>

        {/* Mobile menu */}
        <motion.div
          initial={false}
          animate={open ? { opacity: 1, y: 0, pointerEvents: "auto" } : { opacity: 0, y: -10, pointerEvents: "none" }}
          transition={{ duration: 0.3 }}
          className="absolute inset-x-4 top-20 rounded-3xl border border-white/10 bg-[#0C1A2E]/90 p-4 backdrop-blur-xl md:hidden"
        >
          <ul className="grid grid-cols-2 gap-2">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-medium ${
                    active === l.id ? "bg-primary/10 text-accent" : "text-muted"
                  }`}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.header>

      {/* Scroll progress indicator */}
      <motion.div
        className="fixed left-0 top-0 z-[60] h-0.5 w-full origin-left bg-gradient-to-r from-primary to-secondary"
        style={{ scaleX: progress }}
      />
    </>
  );
}
