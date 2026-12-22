import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";

interface TimelineEvent {
  year: string;
  type: "work" | "education";
  title: string;
  description?: string;
}

function Timeline() {
  const events: TimelineEvent[] = [
    {
      year: "2016–2018",
      type: "work",
      title: "Farsta ridskola",
    },
    {
      year: "2017",
      type: "education",
      title: "Ledarskapsutbildning",
      description: "Svenska Ridsportförbundet",
    },
    {
      year: "2019–2020",
      type: "work",
      title: "Caféansvarig i en ishockeyhall",
    },
    {
      year: "2020",
      type: "work",
      title: "Sommarjobb på Stockholms stadsmuseum",
    },
    {
      year: "2020–2023",
      type: "education",
      title: "Ekonomiprogrammet",
      description: "Jensen gymnasium",
    },
    {
      year: "2021–2022",
      type: "work",
      title: "Hemköp Västerhaninge",
    },
    {
      year: "2022–Nu",
      type: "work",
      title: "Hemköp Vega",
    },
    {
      year: "Hösten 2024",
      type: "education",
      title: "Programmering 1",
      description: "Komvux",
    },
    {
      year: "2025–2027",
      type: "education",
      title: "Fullstack open source",
      description: "Chas Academy",
    },
    {
      year: "Nov 2026–Apr 2027",
      type: "work",
      title: "Praktik på Hemnet",
      description: "LIA inom Fullstack open source, Chas Academy",
    },
  ];
const events: TimelineEvent[] = [
  { year: "2025–2027", type: "education", title: "Fullstack open source", description: "Chas Academy" },
  { year: "Hösten 2024", type: "education", title: "Programmering 1", description: "Komvux" },
  { year: "2022–Nu", type: "work", title: "Hemköp Vega" },
  { year: "2021–2022", type: "work", title: "Hemköp Västerhaninge" },
  { year: "2020–2023", type: "education", title: "Ekonomiprogrammet", description: "Jensen gymnasium" },
  { year: "2020", type: "work", title: "Sommarjobb på Stockholms stadsmuseum" },
  { year: "2019–2020", type: "work", title: "Caféansvarig i en ishockeyhall" },
  { year: "2017", type: "education", title: "Ledarskapsutbildning", description: "Svenska Ridsportförbundet" },
  { year: "2016–2018", type: "work", title: "Farsta ridskola" },
];

const filters = [
  { id: "all", label: "All" },
  { id: "education", label: "Education" },
  { id: "work", label: "Work" },
] as const;

function Timeline() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = events.filter(e => filter === "all" || e.type === filter);

  return (
    <section id="journey" className="relative py-24 md:py-36">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-6">
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-12 md:gap-16">
          {/* Sticky heading */}
          <div className="md:sticky md:top-32 self-start">
            <SectionHeading
              number="03"
              label="Journey"
              title={
                <>
                  Experience & <span className="italic text-pink">education</span>
                </>
              }
              text="My journey through work and learning — every step taught me something I bring into code."
            />

            <div className="inline-flex p-1 rounded-full bg-white/5 border border-white/10 -mt-6 md:-mt-10">
              {filters.map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`relative px-4 py-2 rounded-full text-sm transition-colors ${
                    filter === f.id ? "text-ink" : "text-muted hover:text-cream"
                  }`}
                >
                  {filter === f.id && (
                    <motion.span
                      layoutId="timeline-filter"
                      className="absolute inset-0 rounded-full bg-pink"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Vertical timeline */}
          <div className="relative">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-pink via-white/15 to-transparent" />

            <ul className="space-y-2">
              <AnimatePresence mode="popLayout">
                {visible.map(event => (
                  <motion.li
                    key={event.title}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    className="group relative pl-10"
                  >
                    <span
                      className={`absolute left-0 top-7 w-[15px] h-[15px] rounded-full border-2 border-ink transition-transform group-hover:scale-125 ${
                        event.type === "work" ? "bg-rose" : "bg-mauve"
                      }`}
                    />

                    <div className="rounded-2xl p-5 md:p-6 border border-transparent group-hover:border-white/10 group-hover:bg-white/[0.03] transition-colors">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <span className="font-display italic text-pink">{event.year}</span>
                        <span
                          className={`text-[10px] uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full ${
                            event.type === "work" ? "bg-rose/10 text-rose" : "bg-mauve/10 text-mauve"
                          }`}
                        >
                          {event.type === "work" ? "Work" : "Education"}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-medium">{event.title}</h3>
                      {event.description && (
                        <p className="text-muted text-sm mt-1">{event.description}</p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
