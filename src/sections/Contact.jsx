import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle } from "react-icons/fi";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolio";

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  function validate(data) {
    const e = {};
    if (!data.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Enter a valid email.";
    if (data.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
    return e;
  }

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(formRef.current));
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(
        "service_portfolio",
        "template_portfolio",
        formRef.current,
        { publicKey: "public_demo_key" }
      );
      setStatus("success");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container-px">
        <SectionHeading index="08" subtitle="Contact" title="Let's build something." />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          {/* Left: large editorial typography + info */}
          <div>
            <p className="font-heading text-3xl font-medium leading-tight text-accent md:text-4xl">
              Have a project, role, or idea in mind?
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              I'm currently open to internships and collaborations. Drop a message and I'll get back within 24 hours.
            </p>

            <div className="mt-10 space-y-4">
              <ContactRow icon={<FiMail />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <ContactRow icon={<FiPhone />} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
              <ContactRow icon={<FiMapPin />} label="Location" value={profile.location} />
            </div>

            <div className="mt-10 flex gap-3">
              <SocialLink href={profile.github} icon={<FiGithub />} />
              <SocialLink href={profile.linkedin} icon={<FiLinkedin />} />
              <SocialLink href={profile.twitter} icon={<FiTwitter />} />
            </div>
          </div>

          {/* Right: form */}
          <div className="relative">
            <form ref={formRef} onSubmit={onSubmit} className="card-surface space-y-5 p-6 md:p-8" noValidate>
              <Field label="Your name" name="name" error={errors.name} placeholder="Jane Doe" />
              <Field label="Email" name="email" type="email" error={errors.email} placeholder="jane@company.com" />
              <Field label="Subject" name="subject" placeholder="Internship opportunity" optional />
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell me about it..."
                  className={`w-full resize-none rounded-2xl border bg-background px-4 py-3 text-sm text-accent outline-none transition-colors placeholder:text-muted/60 focus:border-primary ${
                    errors.message ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary group w-full disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send message"}
                <FiSend className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>

            {/* Animated success overlay */}
            <AnimatePresence>
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-border bg-surface/95 backdrop-blur-md"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary"
                  >
                    <FiCheckCircle size={32} />
                  </motion.div>
                  <p className="mt-5 font-heading text-xl font-medium text-accent">Message sent!</p>
                  <p className="mt-1 text-sm text-muted">I'll reply to you shortly.</p>
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-border bg-surface/95 backdrop-blur-md"
                >
                  <p className="font-heading text-xl font-medium text-accent">Something went wrong.</p>
                  <p className="mt-1 text-sm text-muted">Please email me directly at {profile.email}.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">{icon}</span>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
        <p className="text-sm font-medium text-accent">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block transition-opacity hover:opacity-70">
      {content}
    </a>
  ) : (
    content
  );
}

function SocialLink({ href, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-accent transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-white"
    >
      {icon}
    </a>
  );
}

function Field({ label, name, type = "text", error, placeholder, optional }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted">
        {label} {optional && <span className="text-muted/60">(optional)</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className={`w-full rounded-2xl border bg-background px-4 py-3 text-sm text-accent outline-none transition-colors placeholder:text-muted/60 focus:border-primary ${
          error ? "border-red-400" : "border-border"
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}
