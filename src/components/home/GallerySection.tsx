import { motion } from 'framer-motion'

const images = [
  {
    src: '/assets/gallery/gallery_1.png',
    alt: 'Villa interior view 1',
    className: 'w-[200px] h-[350px] sm:w-[260px] sm:h-[450px] lg:w-[301px] lg:h-[525px]'
  },
  {
    src: '/assets/gallery/gallery_2.png',
    alt: 'Villa interior view 2',
    className: 'w-[280px] h-[450px] sm:w-[380px] sm:h-[600px] lg:w-[445px] lg:h-[693px]'
  },
  {
    src: '/assets/gallery/gallery_3.png',
    alt: 'Villa interior view 3',
    className: 'w-[280px] h-[380px] sm:w-[380px] sm:h-[520px] lg:w-[445px] lg:h-[593px]'
  },
  {
    src: '/assets/gallery/gallery_4.png',
    alt: 'Villa interior view 4',
    className: 'w-[280px] h-[460px] sm:w-[380px] sm:h-[620px] lg:w-[445px] lg:h-[706px]'
  },
  {
    src: '/assets/gallery/gallery_5.png',
    alt: 'Villa interior view 5',
    className: 'w-[45px] h-[280px] sm:w-[60px] sm:h-[370px] lg:w-[69px] lg:h-[427px]'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

const imageVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.0,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
}

export default function GallerySection() {
  return (
    <section id="gallery" className="relative w-full bg-[#f5f5f5] py-16 sm:py-20 lg:py-28 overflow-hidden z-10">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="w-full flex flex-col"
      >
        {/* Header container */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 w-full relative flex flex-col items-center select-none">
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="flex items-center gap-[10px] mb-3">
            <div className="w-[10px] h-[10px] rounded-full bg-[#c6ac8f]" />
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-sm md:text-base uppercase tracking-wider text-[#c6ac8f]">
              Gallery
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="font-['Canela_Condensed_Trial','Fraunces',serif] font-light text-3xl sm:text-5xl lg:text-[64px] text-[#0a0908] tracking-tight leading-tight text-center max-w-[804px] capitalize"
          >
            A glimpse into quiet beauty
          </motion.h2>

          {/* Swipe Indicator (Mobile/Tablet) */}
          <motion.div
            variants={itemVariants}
            className="lg:hidden mt-3 flex items-center gap-1.5 text-[#c6ac8f]"
          >
            <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[10px] font-bold uppercase tracking-[0.2em]">
              Swipe to explore
            </span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-xs"
            >
              →
            </motion.span>
          </motion.div>

          {/* Explore Villas Link (Desktop) */}
          <motion.div
            variants={itemVariants}
            className="hidden lg:flex absolute right-16 bottom-2 items-center"
          >
            <a
              href="#villas"
              className="group flex items-center gap-[10px] border-b border-[#0a0908] pb-1 hover:opacity-75 transition-opacity duration-300 no-underline"
            >
              <span className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-base xl:text-lg text-[#0a0908]">
                Explore Villas
              </span>
              <img
                src="/assets/gallery/arrow.svg"
                alt=""
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 select-none"
              />
            </a>
          </motion.div>

          {/* Explore Villas Link (Mobile) */}
          <motion.div
            variants={itemVariants}
            className="lg:hidden mt-6 flex justify-center"
          >
            <a
              href="#villas"
              className="group flex items-center gap-[10px] border-b border-[#0a0908] pb-1 hover:opacity-75 transition-opacity duration-300 no-underline"
            >
              <span className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-sm text-[#0a0908]">
                Explore Villas
              </span>
              <img
                src="/assets/gallery/arrow.svg"
                alt=""
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 select-none"
              />
            </a>
          </motion.div>
        </div>

        {/* Images Row */}
        <div className="w-full overflow-x-auto scrollbar-none mt-12 lg:mt-16">
          <div className="flex gap-[10px] items-start px-6 md:px-12 lg:pl-16 lg:pr-32 pb-4">
            {images.map((image, index) => (
              <motion.div
                key={index}
                variants={imageVariants}
                className={`shrink-0 relative overflow-hidden rounded-2xl group ${image.className}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
