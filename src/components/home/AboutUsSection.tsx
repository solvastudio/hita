import { motion } from 'framer-motion'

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

export default function AboutUsSection() {
  return (
    <section id="about" className="w-full bg-[#f5f5f5] px-6 pt-20 md:px-12 lg:px-16 lg:pt-32 flex justify-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl flex flex-col gap-12 lg:gap-24 items-start">
        {/* Header row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="w-full flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-[10px] shrink-0">
            <img src="/assets/about/dot.svg" className="w-[10px] h-[10px] select-none" alt="" />
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-sm lg:text-base uppercase tracking-wider text-[#c6ac8f] select-none">
              About Us
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="font-['Canela_Condensed_Trial','Fraunces',serif] font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black tracking-tight leading-tight w-full lg:max-w-2xl"
          >
            Inspired by harmony between people, space, and nature
          </motion.h2>
        </motion.div>

        {/* Middle content: Grid System on desktop */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left side: Main Image and 2 paragraphs */}
          <motion.div
            variants={itemVariants}
            className="w-full lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
          >
            <img
              src="/assets/about/about-img-1.png"
              className="w-full h-[400px] md:h-[550px] lg:h-[600px] object-cover rounded-2xl shadow-md"
              alt="Villa Hita Living Area"
            />
            <div className="w-full flex flex-col gap-6">
              <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal text-base md:text-lg text-neutral-700 leading-relaxed text-justify lg:text-left">
                Villa Hita is rooted in a timeless philosophy — that true well-being comes from balance. Inspired by
                the essence of Tri Hita Karana, it reflects a way of living where harmony is nurtured between human
                connection, the spaces we inhabit, and the natural world that surrounds us.
              </p>
              <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal text-base md:text-lg text-neutral-700 leading-relaxed text-justify lg:text-left">
                Every element is designed with intention. Open spaces invite light and air to flow freely, natural
                materials ground the experience, and each detail supports a sense of calm and quiet happiness.
              </p>
            </div>
          </motion.div>

          {/* Right side: Secondary small image and Paragraph 3 */}
          <motion.div
            variants={itemVariants}
            className="w-full lg:col-span-4 flex flex-col items-start lg:items-end gap-8"
          >
            <img
              src="/assets/about/about-img-2.png"
              className="w-full sm:w-[291px] lg:w-full h-[300px] md:h-[350px] object-cover rounded-2xl shadow-md lg:ml-auto"
              alt="Villa Hita Courtyard"
            />
            <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal text-base md:text-lg text-neutral-700 text-left lg:text-right tracking-tight w-full leading-relaxed max-w-sm lg:max-w-none">
              More than a place to stay, Hita is a space to reconnect — with others, with nature, and with yourself. A gentle reminder that beauty is found in balance, and happiness begins in harmony.
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom content: Middle text, large full-width image, and Explore link */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="w-full flex flex-col gap-12 lg:gap-16 items-center mt-12"
        >
          <motion.p
            variants={itemVariants}
            className="font-['Plus_Jakarta_Sans',sans-serif] font-normal text-base md:text-xl lg:text-2xl text-neutral-800 text-center tracking-tight w-full max-w-3xl leading-relaxed"
          >
            We believe that true luxury lies in balance — between design and nature, stillness and experience. Each
            villa is carefully curated to reflect a deeper sense of peace, where textures, light, and space exist in
            harmony. More than a place to stay, it is a place to feel, to breathe, and to simply be.
          </motion.p>

          <motion.div variants={itemVariants} className="w-full overflow-hidden rounded-3xl shadow-lg">
            <img
              src="/assets/about/about-img-3.png"
              className="w-full h-[300px] sm:h-[450px] lg:h-[600px] xl:h-[700px] object-cover hover:scale-[1.01] transition-transform duration-700"
              alt="Villa Hita Balcony View"
            />
          </motion.div>

          <motion.div variants={itemVariants} className="w-full flex justify-center mt-6">
            <a
              href="#projects"
              className="flex flex-col gap-[6px] items-center w-[194px] group no-underline mt-[40px] lg:mt-0"
            >
              <div className="w-full flex items-center justify-between cursor-pointer">
                <span className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-base lg:text-lg text-[#0a0908] tracking-wider uppercase group-hover:text-[#c6ac8f] transition-colors">
                  Explore Villas
                </span>
                <img
                  src="/assets/about/arrow-up-right.svg"
                  className="w-[20px] h-[20px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                  alt=""
                />
              </div>
              <div className="w-full h-[1px] bg-black/20 group-hover:bg-[#c6ac8f] transition-colors" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
