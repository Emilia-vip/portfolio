import { motion } from "framer-motion";
import focus from "../assets/target.port.webp";
import brain from "../assets/mindset.port.webp";
import vison from "../assets/Planning.port.webp";
import SectionHeading from "../components/SectionHeading";

const stack = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "HTML", "CSS", "SQL", "PHP"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Sass", "Framer Motion"] },
  { title: "Backend", items: ["Node.js", "Express", "Laravel"] },
  { title: "APIs", items: ["GraphQL", "Apollo", "REST APIs"] },
  { title: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL"] },
  { title: "Cloud & DevOps", items: ["Git", "GitHub", "Docker", "Vercel", "Netlify", "Render"] },
  { title: "Testing & Tools", items: ["Postman", "Jest", "Vitest", "Cypress", "DataGrip", "Amplitude"] },
  { title: "Familiar with", items: ["Python", "Java", "Ruby", "Swift", "Rust"] },
];

const pillars = [
  {
    title: "Focus",
    text: "Developing high-performance web applications with modern architecture and responsive design — future-proof solutions that are as fast as they are functional.",
    image: focus,
  },
  {
    title: "Mindset",
    text: "I view coding as a digital craft. This portfolio documents my journey, from the very first line of code to complex systems.",
    image: brain,
  },
  {
    title: "Vision",
    text: "Driven by a passion for continuous growth and the future of tech. I strive to evolve with every new breakthrough and master the tools of tomorrow.",
    image: vison,
  },
];

function AboutMe() {
  return (
    <section id="about" className="relative py-24 md:py-36">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-6">
        <SectionHeading
          number="01"
          label="About"
          title={
            <>
              Hi, I'm Emilia — I build things for the web with{" "}
              <span className="italic text-pink">care & curiosity.</span>
            </>
          }
        />

        {/* Pillars */}
        <div className="grid md:grid-cols-3 border-t border-white/10">
          {pillars.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className={`group py-10 md:px-8 border-b md:border-b-0 border-white/10 ${
                index > 0 ? "md:border-l" : "md:pl-0"
              }`}
            >
              <div className="flex items-center gap-5 mb-6">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 rounded-full bg-pink/40 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-full border border-pink/60 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
                  <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-cream to-pink flex items-center justify-center shadow-[0_10px_30px_rgba(244,169,192,0.25)] transition-transform duration-500 group-hover:scale-110">
                    <img src={item.image} alt="" className="w-10 h-10 object-contain" />
                  </div>
                </div>
                <h3 className="font-display text-2xl">{item.title}</h3>
              </div>
              <p className="text-muted leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 md:mt-28 rounded-[2rem] bg-ink-2 border border-white/10 p-6 sm:p-10 md:p-12"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <h3 className="font-display text-3xl md:text-4xl font-light">
              Tech <span className="italic text-pink">stack</span>
            </h3>
            <p className="text-muted text-sm max-w-sm">
              Languages, frameworks, databases and tools I'm learning and working with.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-12">
            {stack.map(group => (
              <div
                key={group.title}
                className="flex flex-col sm:flex-row sm:items-baseline gap-3 py-5 border-t border-white/10"
              >
                <p className="sm:w-32 shrink-0 text-[11px] uppercase tracking-[0.25em] text-pink">
                  {group.title}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(tech => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-[13px] bg-white/5 border border-white/10 hover:border-pink/60 hover:text-pink transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutMe;
