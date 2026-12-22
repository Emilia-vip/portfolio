import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "Avora",
    description:
      "A wardrobe app where you add your clothes and an AI picks an outfit based on the items you've added. Built with React Native and TypeScript. Currently under development.",
    tech: ["React Native", "TypeScript", "CSS"],
    github: "https://github.com/Emilia-vip/Avora",
    status: "In progress",
  },
  {
    title: "Dress up game",
    description:
      "A fun and interactive fashion game where users style characters with different outfits. Built with React, TypeScript and Tailwind, with MongoDB for storing user data and game content.",
    tech: ["React", "TypeScript", "MongoDB"],
    github: "https://github.com/Emilia-vip/Top-modle-Dress-Up",
  },
  {
    title: "Massage website",
    description:
      "A full-featured website for a massage business, including an online booking system and detailed information about treatments and services. Focused on usability and clear presentation.",
    tech: ["JavaScript", "TypeScript", "CSS"],
    github: "https://github.com/Emilia-vip/Massage-webbsite",
  },
  {
    title: "Calculator",
    description:
      "A responsive calculator built with React and TypeScript, designed to handle complex calculations with a clean and intuitive interface. Styled with Tailwind CSS.",
    tech: ["React", "TypeScript", "Tailwind"],
    github: "https://github.com/Emilia-vip/Calculator",
  },
  {
    title: "Portfolio",
    description:
      "This site — a personal portfolio showcasing my projects and skills in modern web development, with a focus on clean design, responsiveness and user experience.",
    tech: ["React", "TypeScript", "Tailwind"],
    github: "https://github.com/Emilia-vip/portfolio",
  },
];

function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-36 bg-ink-2 border-y border-white/5">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-6">
        <SectionHeading
          number="02"
          label="Selected work"
          title={
            <>
              Projects I've <span className="italic text-pink">built</span> & explored
            </>
          }
          text="A selection of projects from my journey as a developer — from first experiments to full-stack apps."
        />

        <ul className="border-t border-white/10">
          {projects.map((project, index) => (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="border-b border-white/10"
            >
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid md:grid-cols-[80px_1fr_1.2fr_48px] gap-4 md:gap-8 py-10 md:py-12 items-start"
              >
                {/* Hover background */}
                <span className="absolute inset-0 -mx-5 sm:-mx-6 rounded-3xl bg-white/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <span className="relative font-display italic text-pink text-lg">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <h3 className="font-display text-3xl md:text-4xl font-light tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                    {project.title}
                  </h3>
                  {project.status && (
                    <span className="inline-block mt-3 px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.2em] bg-rose/15 text-rose">
                      {project.status}
                    </span>
                  )}
                </div>

                <div className="relative">
                  <p className="text-muted leading-relaxed mb-5">{project.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map(tech => (
                      <li
                        key={tech}
                        className="text-[11px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-white/10 text-cream/80"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="relative hidden md:flex w-12 h-12 rounded-full border border-white/15 items-center justify-center text-lg transition-all duration-300 group-hover:bg-pink group-hover:text-ink group-hover:border-pink group-hover:-rotate-45">
                  →
                </span>
                <span className="relative md:hidden text-sm text-pink">View on GitHub ↗</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Projects;
