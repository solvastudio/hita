import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Villa {
  id: string
  name: string
  location: string
  description: string
  bedrooms: number
  imgSmall: string
  imgLarge: string
}

const villas: Villa[] = [
  {
    id: '01',
    name: 'SAMANA hILLS',
    location: 'Uluwatu, Bali',
    description: 'Every element is thoughtfully considered to enhance a sense of balance and ease. From private spaces to personalized service, each detail is designed to offer a seamless and refined living experience.',
    bedrooms: 3,
    imgSmall: '/assets/villas/samana-small.png',
    imgLarge: '/assets/villas/samana-large.png',
  },
  {
    id: '02',
    name: 'ASRI VILLA',
    location: 'Ubud, Bali',
    description: 'Tucked away in the serene valleys of Ubud, this space harmonizes with lush forest views. Designed for deep relaxation, the villa features open lounge areas and local wood craftwork.',
    bedrooms: 2,
    imgSmall: '/assets/villas/samana-small.png',
    imgLarge: '/assets/villas/samana-large.png',
  },
  {
    id: '03',
    name: 'NUNGGALAN ESTATE',
    location: 'Uluwatu, Bali',
    description: 'Perched atop rugged limestone cliffs, offering endless panoramas of the Indian Ocean. A majestic sunset-facing pavilion complements minimalist stone interiors.',
    bedrooms: 4,
    imgSmall: '/assets/villas/samana-small.png',
    imgLarge: '/assets/villas/samana-large.png',
  },
  {
    id: '04',
    name: 'MELASTI MANOR',
    location: 'Melasti, Bali',
    description: 'A private retreat featuring curated local art, serene water gardens, and expansive light-filled spaces. Crafted for the ultimate peace of mind and comfort.',
    bedrooms: 3,
    imgSmall: '/assets/villas/samana-small.png',
    imgLarge: '/assets/villas/samana-large.png',
  },
  {
    id: '05',
    name: 'BINGIN CLIFFHOUSE',
    location: 'Bingin, Bali',
    description: "Direct ocean views meet refined modern interiors. Steps away from white sandy beaches, it is the perfect location for listening to waves and catching Bali's surf breeze.",
    bedrooms: 2,
    imgSmall: '/assets/villas/samana-small.png',
    imgLarge: '/assets/villas/samana-large.png',
  },
]

// Scroll entrance animation configurations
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

// Slide-fade transition variants for carousel components
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 30 : -30,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 30 : -30,
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
}

export default function CollectionSection() {
  const [[page, direction], setPage] = useState([0, 0])
  const activeIndex = (page % villas.length + villas.length) % villas.length
  const currentVilla = villas[activeIndex]

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection])
  }

  return (
    <section id="collection" className="w-full bg-[#f5f5f5] px-6 py-20 md:px-12 lg:px-16 lg:py-32 flex justify-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl flex flex-col gap-12 lg:gap-20 items-start">
        
        {/* Header Block */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="w-full flex flex-col gap-4 items-center"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-[10px]">
            <div className="w-[10px] h-[10px] rounded-full bg-[#c6ac8f]" />
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-sm lg:text-base uppercase tracking-wider text-[#c6ac8f] select-none">
              Another To Stay
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="font-['Canela_Condensed_Trial','Fraunces',serif] font-light text-3xl sm:text-4xl md:text-5xl lg:text-[64px] text-[#0a0908] text-center tracking-tight leading-tight w-full max-w-4xl"
          >
            A curated collection of spaces, each with its own sense of balance
          </motion.h2>
        </motion.div>

        {/* Carousel Content */}
        <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 items-start mt-4 lg:mt-8">
          
          {/* Left Column: Small Image and Villa details */}
          <div className="w-full lg:w-[43%] flex flex-col gap-8 lg:gap-16">
            
            {/* Small Image (desktop only) */}
            <div className="hidden lg:block w-[300px] h-[300px] xl:w-[350px] xl:h-[351px] overflow-hidden relative bg-black/5 rounded-2xl">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.img
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  src={currentVilla.imgSmall}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Villa details Info Card */}
            <div className="w-full min-h-[300px] flex flex-col justify-between">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="flex flex-col gap-6"
                >
                  {/* Title and Location */}
                  <div className="flex flex-col gap-2">
                    <h3 className="font-['Canela_Condensed_Trial','Fraunces',serif] text-4xl lg:text-[64px] font-light text-[#0a0908] uppercase leading-none tracking-tight">
                      {currentVilla.name}
                    </h3>
                    <p className="font-['Plus_Jakarta_Sans',sans-serif] text-lg lg:text-[24px] text-[#0a0908] tracking-tight">
                      {currentVilla.location}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="font-['Plus_Jakarta_Sans',sans-serif] text-base lg:text-[24px] font-medium text-[#0a0908] leading-relaxed tracking-tight">
                    {currentVilla.description}
                  </p>

                  {/* Amenities Features & Explore button */}
                  <div className="flex items-center justify-between border-t border-[#0a0908]/10 pt-6 mt-2">
                    
                    {/* Bedrooms */}
                    <div className="flex items-center gap-[10px]">
                      <img
                        src="/assets/villas/vector-bed.svg"
                        alt="Bedrooms icon"
                        className="w-8 h-8 md:w-10 md:h-10 object-contain"
                      />
                      <span className="font-['Plus_Jakarta_Sans',sans-serif] text-sm lg:text-[24px] text-[#0a0908] tracking-tight">
                        {currentVilla.bedrooms} Bedrooms
                      </span>
                    </div>

                    {/* Explore Link */}
                    <div className="relative pb-[6px] border-b border-[#0a0908]">
                      <a
                        href={`#explore-${currentVilla.id}`}
                        className="group flex items-center gap-[10px]"
                      >
                        <span className="font-['Plus_Jakarta_Sans',sans-serif] text-sm lg:text-[24px] font-medium text-[#0a0908] tracking-tight">
                          Explore Villas
                        </span>
                        <img
                          src="/assets/villas/vector-arrow.svg"
                          alt="Arrow icon"
                          className="w-[20px] h-[20px] object-contain transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>
                    </div>

                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* Right Column: Large Arched Image */}
          <div className="w-full lg:w-[57%] aspect-[4/3] lg:aspect-auto lg:h-[600px] xl:h-[800px] overflow-hidden relative bg-black/5 rounded-2xl">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.img
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                src={currentVilla.imgLarge}
                alt={currentVilla.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

        </div>

        {/* Carousel Bottom Navigation */}
        <div className="w-full flex items-center justify-between border-t border-[#0a0908]/10 pt-6 mt-4 lg:mt-8">
          
          {/* Slide Indicator */}
          <p className="font-['Plus_Jakarta_Sans',sans-serif] text-4xl lg:text-[64px] font-light text-[#0a0908] tracking-tight">
            <span className="font-medium">{currentVilla.id}</span>
            <span className="text-[#0a0908]/50">/05</span>
          </p>

          {/* Prev / Next Custom Arrows */}
          <div className="flex items-center gap-6">
            
            {/* Prev Arrow */}
            <button
              onClick={() => paginate(-1)}
              aria-label="Previous Villa"
              className="text-[#0a0908] hover:text-[#c6ac8f] transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
            >
              <svg width="45" height="42" viewBox="0 0 45 42.426" fill="none" className="h-6 w-auto lg:h-10">
                <path d="M2.32806 22.1032L2.3351 20.9199L42.5257 20.6251L42.5187 21.8084L2.32806 22.1032Z" fill="currentColor" stroke="currentColor" />
                <path d="M13.3055 32.1464L12.4618 32.9873L0.707492 21.1932L1.55115 20.3523L13.3055 32.1464Z" fill="currentColor" stroke="currentColor" />
                <path d="M13.4517 10.1113L12.6191 9.28157L0.707121 21.2329L1.53969 22.0626L13.4517 10.1113Z" fill="currentColor" stroke="currentColor" />
              </svg>
            </button>

            {/* Next Arrow */}
            <button
              onClick={() => paginate(1)}
              aria-label="Next Villa"
              className="text-[#0a0908] hover:text-[#c6ac8f] transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
            >
              <svg width="45" height="42" viewBox="53 0 45 42.426" fill="none" className="h-6 w-auto lg:h-10">
                <path d="M93.8997 22.1032L93.8926 20.9199L53.702 20.6251L53.709 21.8084L93.8997 22.1032Z" fill="currentColor" stroke="currentColor" />
                <path d="M82.9223 32.1464L83.7659 32.9873L95.5202 21.1932L94.6766 20.3523L82.9223 32.1464Z" fill="currentColor" stroke="currentColor" />
                <path d="M82.7761 10.1113L83.6086 9.28157L95.5206 21.2329L94.6881 22.0626L82.7761 10.1113Z" fill="currentColor" stroke="currentColor" />
              </svg>
            </button>

          </div>

        </div>

      </div>
    </section>
  )
}
