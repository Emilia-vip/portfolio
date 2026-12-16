import { motion } from "framer-motion"

interface SectionHeadingProps {
  number: string
  label: string
  title: React.ReactNode
  text?: string
}

function SectionHeading({ number, label, title, text }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-12 md:mb-20"
    >
      <div className="flex items-center gap-4 mb-6">
        <span className="font-display italic text-pink text-lg">{number}</span>
        <span className="h-px w-12 bg-pink/40" />
        <span className="text-[11px] uppercase tracking-[0.35em] text-muted">{label}</span>
      </div>

      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light leading-[1.05] tracking-tight max-w-3xl">
        {title}
      </h2>

      {text && (
        <p className="mt-6 text-muted text-base md:text-lg max-w-xl leading-relaxed">{text}</p>
      )}
    </motion.div>
  )
}

export default SectionHeading
