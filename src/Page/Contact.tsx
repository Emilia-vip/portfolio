import { useState } from "react";
import { motion } from "framer-motion";

const EMAIL = "emiliaviperstrand@gmail.com";
const PHONE = "070634787";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-40 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(244,169,192,0.14),transparent_60%)]" />
      </div>

      <div className="relative max-w-[1100px] mx-auto px-5 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="font-display italic text-pink text-lg">04</span>
            <span className="h-px w-12 bg-pink/40" />
            <span className="text-[11px] uppercase tracking-[0.35em] text-muted">Contact</span>
          </div>

          <h2 className="font-display font-light text-[clamp(2.8rem,9vw,7rem)] leading-[0.95] tracking-tight">
            Let's work
            <br />
            <span className="italic text-pink">together.</span>
          </h2>

          <p className="mt-8 text-muted text-base md:text-lg max-w-md mx-auto leading-relaxed">
            Have a question, an idea or an opportunity? I'd love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-pink text-ink font-medium text-base sm:text-lg hover:bg-cream transition-colors break-all"
          >
            {EMAIL}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>

          <button
            onClick={copyEmail}
            className="text-sm text-muted hover:text-pink transition-colors"
          >
            {copied ? "Copied to clipboard ✓" : "or copy email address"}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 grid sm:grid-cols-3 max-w-2xl mx-auto border-t border-white/10"
        >
          {[
            { label: "Phone", value: PHONE, href: `tel:${PHONE}` },
            { label: "GitHub", value: "Emilia-vip", href: "https://github.com/Emilia-vip" },
            { label: "Based in", value: "Stockholm, SE" },
          ].map(item => (
            <div key={item.label} className="py-6 sm:border-l first:border-l-0 border-white/10">
              <p className="text-[11px] uppercase tracking-[0.25em] text-muted mb-2">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="hover:text-pink transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <p>{item.value}</p>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
