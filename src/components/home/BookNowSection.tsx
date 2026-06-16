import { motion } from 'framer-motion'

const bgImage = "/assets/book-now/bg.png"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function BookNowSection() {
  return (
    <section className="relative w-full h-[550px] sm:h-[650px] md:h-[800px] lg:h-[1117px] overflow-hidden flex items-center justify-center">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0 h-full w-full pointer-events-none overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] as const }}
          alt="Book Now Background"
          className="h-full w-full object-cover object-center"
          src={bgImage}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#0a0908]/40 md:bg-[#0a0908]/30" />
      </div>

      {/* Content Layer */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 w-full max-w-[1150px] mx-auto flex flex-col items-center gap-[24px] sm:gap-[30px] lg:gap-[40px] h-full justify-end pb-[97px]"
      >
        <motion.h2
          variants={itemVariants}
          className="font-canela text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-normal leading-tight tracking-[-1.28px] text-[#f5f5f5] max-w-4xl text-center capitalize"
        >
          A Private Escape, Thoughtfully Prepared For You
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="font-['Plus_Jakarta_Sans',sans-serif] text-sm sm:text-base md:text-xl lg:text-[20px] font-medium leading-relaxed tracking-[-0.4px] text-[#f5f5f5] max-w-3xl text-center whitespace-pre-line"
        >
          Reserve your villa and experience a space where beauty, balance, and quiet comfort come together.
          {"\n"}Every detail is designed to welcome you with ease.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-2">
          <button
            className="w-[180px] h-[54px] sm:w-[220px] sm:h-[64px] md:w-[262px] md:h-[76px] rounded-none border border-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0908] bg-transparent text-[#F5F5F5] font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-xs sm:text-sm md:text-[20px] tracking-[-0.4px] uppercase transition-all duration-300 cursor-pointer shadow-[0px_4px_4px_rgba(0,0,0,0.25)] flex items-center justify-center px-0 py-0"
          >
            Reserve
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}
