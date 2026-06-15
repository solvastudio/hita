import { motion } from 'framer-motion'

const imgRectangle7 = "/assets/hero-bg.png";
const imgVector = "/assets/scroll-arrow.svg";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0 h-full w-full pointer-events-none overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] as const }}
          alt="Luxury Fashion Interior"
          className="h-full w-full object-cover object-center"
          src={imgRectangle7}
        />
        <div className="absolute inset-0 bg-[#0a0908]/40" />
      </div>

      {/* Headings */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.h1
          variants={itemVariants}
          className="font-['Canela_Condensed_Trial','Fraunces',serif] text-4xl sm:text-6xl md:text-7xl lg:text-[90px] xl:text-[96px] font-light tracking-[-0.02em] leading-none text-white"
        >
          Designed for Beauty.
        </motion.h1>

        <motion.h1
          variants={itemVariants}
          className="font-['Canela_Condensed_Trial','Fraunces',serif] text-4xl sm:text-6xl md:text-7xl lg:text-[90px] xl:text-[96px] font-light tracking-[-0.02em] leading-none text-white"
        >
          Rooted in Balance.
        </motion.h1>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex justify-center"
      >
        <motion.a
          href="#service"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="inline-flex items-center justify-center cursor-pointer"
          aria-label="Scroll Down"
        >
          <img
            src={imgVector}
            alt="Scroll Indicator"
            className="w-[69px] h-[33px] opacity-70 hover:opacity-100 transition-opacity"
          />
        </motion.a>
      </motion.div>
    </section>
  )
}
