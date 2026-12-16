import { motion } from "framer-motion"
import profilbild from "../assets/profilbild.port.webp"

const stack = [
  "React", "Next.js", "TypeScript", "GraphQL", "Apollo", "JavaScript", "Node.js", "Express",
  "Tailwind CSS", "MongoDB", "PostgreSQL", "Amplitude", "Laravel", "Docker", "Framer Motion", "React Native",
]

function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center pt-32 pb-16 overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(244,169,192,0.18),transparent_65%)]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(212,165,224,0.08),transparent_60%)]" />
      </div>

      <div className="relative max-w-[1100px] w-full mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-muted mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-sage opacity-75 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
          </span>
          Available for new opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display font-light text-[clamp(2.5rem,11vw,10rem)] leading-[0.95] tracking-tight sm:whitespace-nowrap"
        >
          Emilia <span className="italic text-pink">Eriksson</span>
        </motion.h1>

        <div className="mt-10 md:mt-14 grid md:grid-cols-[1fr_auto] gap-14 md:gap-16 items-center">
          <div>
            <div className="h-px w-full max-w-md bg-gradient-to-r from-pink/60 to-transparent mb-8" />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-muted text-base md:text-xl max-w-lg leading-relaxed"
            >
              Aspiring <span className="text-cream">full-stack developer</span> who sees code as a
              digital craft — building fast, thoughtful and beautiful things for the web.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-pink text-ink font-medium hover:bg-cream transition-colors"
              >
                See my work
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-7 py-3.5 rounded-full border border-white/15 hover:border-pink hover:text-pink transition-colors"
              >
                Get in touch
              </a>
            </motion.div>
          </div>

          {/* Portrait in a morphing blob frame */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="group relative mx-auto md:mr-6 lg:-mt-36 w-[250px] sm:w-[280px]"
          >
            {/* Soft glow + offset outline blob */}
            <div className="absolute inset-4 bg-pink/30 blur-3xl rounded-full" />
            <div className="absolute inset-0 translate-x-4 translate-y-3 border border-pink/50 rounded-[42%_58%_70%_30%/45%_45%_55%_55%]" />

            <div className="relative aspect-square rounded-[42%_58%_70%_30%/45%_45%_55%_55%] overflow-hidden bg-gradient-to-br from-pink to-pink-dark p-1.5 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
              <div className="w-full h-full rounded-[42%_58%_70%_30%/45%_45%_55%_55%] overflow-hidden bg-[#e4e6ea]">
                <img
                  src={profilbild}
                  alt="Emilia Eriksson"
                  fetchPriority="high"
                  loading="eager"
                  className="w-full h-full object-cover object-top scale-105"
                />
              </div>
            </div>

            {/* Rotating badge */}
            <div className="absolute -top-6 -right-8 w-24 h-24 rounded-full bg-ink-2 border border-white/10 flex items-center justify-center shadow-xl">
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_14s_linear_infinite]">
                <defs>
                  <path id="badge-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                </defs>
                <text className="fill-pink text-[10.5px] uppercase tracking-[0.2em]">
                  <textPath href="#badge-circle">Full-stack · Developer ·</textPath>
                </text>
              </svg>
              <span className="text-pink text-xl">✦</span>
            </div>

            {/* Studying card */}
            <div className="absolute -bottom-10 -left-8 sm:-left-14 px-4 py-3 rounded-2xl bg-ink-2/90 backdrop-blur border border-white/10 shadow-2xl">
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted">Studying</p>
              <p className="text-sm font-medium">Fullstack @ Chas Academy</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="relative mt-20 md:mt-24 border-y border-white/10 py-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee">
          {[...stack, ...stack].map((tech, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 font-display text-2xl md:text-3xl font-light text-muted whitespace-nowrap">
              {tech}
              <span className="text-pink text-lg">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
