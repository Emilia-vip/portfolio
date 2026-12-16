import { motion } from "framer-motion";

function Contact() {
  const contacts = [
    {
      title: "Email",
      value: "emiliaviperstrand@gmail.com",
      href: "mailto:emiliaviperstrand@gmail.com",
      color: "from-[#d2be96] to-[#9c8b6a]",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      ),
    },
    {
      title: "Phone",
      value: "070634787",
      href: "tel:070634787",
      color: "from-[#e1b9a8] to-[#c98f76]",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-28 overflow-hidden bg-[#faf9f6]">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-60 h-60 md:w-96 md:h-96 bg-[rgba(210,190,160,0.2)] rounded-full blur-[90px] md:blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 md:w-96 md:h-96 bg-[rgba(156,139,106,0.1)] rounded-full blur-[90px] md:blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative max-w-[900px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, translateY: 30 }}
          whileInView={{ opacity: 1, translateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/40 backdrop-blur-2xl border border-[rgba(200,180,150,0.3)] rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 md:p-14 shadow-[0_20px_50px_rgba(120,100,70,0.1)] will-change-transform"
        >
          <div className="text-center mb-8 md:mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#3f3a32] tracking-tight">
              Contact <span className="text-[#9c8b6a]">Me</span>
            </h2>
            <p className="text-[#5f584f] text-sm sm:text-base md:text-lg leading-relaxed max-w-[480px] mx-auto">
              Have a question or want to work together? Don't hesitate to reach out!
            </p>
            <div className="flex justify-center">
              <span className="px-4 py-1 rounded-full bg-[#9c8b6a]/10 text-[#9c8b6a] text-sm font-medium border border-[#9c8b6a]/20">
                Available for new opportunities
              </span>
            </div>
          </div>

          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2">
            {contacts.map((item, index) => (
              <motion.a
                key={item.title}
                href={item.href}
                initial={{ opacity: 0, translateY: 20 }}
                whileInView={{ opacity: 1, translateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative group block will-change-transform"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-[#9c8b6a] to-[#d2be96] rounded-3xl blur opacity-0 group-hover:opacity-15 transition duration-500" />

                <motion.div
                  whileHover={{ translateY: -8 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="relative h-full bg-white/60 backdrop-blur-md border border-white/50 rounded-3xl p-6 md:p-8 shadow-sm group-hover:shadow-2xl transition-all duration-500 overflow-hidden will-change-transform"
                >
                  <div className={`absolute -right-4 -top-4 w-20 h-20 bg-gradient-to-br ${item.color} rounded-full opacity-40 group-hover:scale-150 transition-transform duration-700`} />

                  <div className="relative z-10">
                    <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#9c8b6a]/10 text-[#9c8b6a] transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                      {item.icon}
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-[#3f3a32] mb-2 tracking-tight">
                      {item.title}
                    </h3>

                    <p className="text-[#5f584f] text-sm md:text-base break-all opacity-80 group-hover:opacity-100 group-hover:text-[#9c8b6a] transition-all">
                      {item.value}
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full h-1 bg-[rgb(255,255,255)] overflow-hidden">
                    <div className="absolute inset-0 w-0 group-hover:w-full bg-[#f1a5a5] transition-all duration-500 ease-out">
                      <div className="absolute -left-full top-0 h-full w-24 bg-gradient-to-r from-transparent via-white/80 to-transparent -skew-x-[25deg] animate-[shine_1.5s_infinite]" />
                    </div>
                  </div>
                </motion.div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
