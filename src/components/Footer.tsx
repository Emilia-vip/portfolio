function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} <span className="font-display text-cream">Emilia Eriksson</span>
        </p>
        <p>Designed & built with React, TypeScript & Tailwind</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-pink transition-colors"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}

export default Footer
