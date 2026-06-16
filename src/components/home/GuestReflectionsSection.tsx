import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote:
      "A truly peaceful escape. Every detail felt intentional, and the atmosphere was incredibly calming. It’s a place that stays with you.",
    author: "Anne",
    country: "South Korea",
  },
  {
    quote:
      "Finding harmony was effortless here. The morning breeze, the natural wood textures, and the absolute privacy were perfect.",
    author: "Yuki",
    country: "Japan",
  },
  {
    quote:
      "An absolute masterpiece of quiet luxury. The connection between the indoor spaces and the serene garden was magical.",
    author: "Liam",
    country: "Sweden",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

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
};

export default function GuestReflectionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handlePrev = () => {
    if (activeIndex > 0) {
      setDirection(-1);
      setActiveIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < testimonials.length - 1) {
      setDirection(1);
      setActiveIndex((prev) => prev + 1);
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 50 : -50,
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
    exit: (dir: number) => ({
      x: dir > 0 ? -50 : 50,
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  const isFirst = activeIndex === 0;
  const isLast = activeIndex === testimonials.length - 1;

  return (
    <section
      id="reflections"
      className="relative w-full min-h-[750px] sm:min-h-[850px] lg:min-h-[1117px] bg-[#eae0d5] overflow-hidden flex flex-col items-center justify-between py-16 sm:py-20 lg:py-24 px-6 md:px-12 xl:px-[53px] z-10"
    >
      {/* Background SVG Wave */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img
          src="/assets/reflections/bg-wave.svg"
          className="w-full h-full object-cover object-center opacity-70"
          alt=""
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 w-full max-w-[1190px] mx-auto flex flex-col items-center justify-between h-full min-h-[550px] sm:min-h-[680px] lg:min-h-[920px] gap-12 sm:gap-16 lg:gap-0"
      >
        {/* Eyebrow and Heading */}
        <div className="flex flex-col items-center gap-[10px] w-full">
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-[10px]"
          >
            <div className="w-[10px] h-[10px] rounded-full bg-[#5e503f]" />
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-[#5e503f] text-base sm:text-lg md:text-xl lg:text-[24px] tracking-[-0.02em]">
              Guest Reflections
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="font-canela text-3xl sm:text-5xl lg:text-[64px] font-light leading-tight tracking-[-0.02em] text-black max-w-4xl text-center capitalize mt-2 select-none"
          >
            Moments of stillness, shared by those who stayed
          </motion.h2>
        </div>

        {/* Testimonial Quote Carousel with AnimatePresence */}
        <div className="w-full overflow-hidden flex flex-col items-center justify-center min-h-[200px] sm:min-h-[240px] lg:min-h-[300px]">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full flex flex-col gap-[20px] items-center text-center"
            >
              <p className="capitalize font-canela leading-tight md:leading-normal font-light text-xl sm:text-3xl lg:text-[48px] text-black tracking-[-0.02em] max-w-5xl select-none">
                "{testimonials[activeIndex].quote}"
              </p>
              <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal leading-normal text-base sm:text-lg lg:text-[24px] text-[#0a0908] tracking-[-0.02em] select-none mt-2">
                <span className="font-semibold italic">
                  {testimonials[activeIndex].author}
                </span>
                <span> - {testimonials[activeIndex].country}</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Custom Navigation Buttons (WCAG Accessibility Compliant) */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-[10px] select-none"
        >
          <button
            onClick={handlePrev}
            disabled={isFirst}
            className="p-2 transition-transform duration-300 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed outline-none focus-visible:ring-2 focus-visible:ring-[#5e503f]/50 rounded-full"
            aria-label="Previous testimonial"
          >
            <svg
              width="44"
              height="43"
              viewBox="0 0 44 43"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.32806 22.1032L2.3351 20.9199L42.5257 20.6251L42.5187 21.8084L2.32806 22.1032Z"
                fill="#0A0908"
                stroke="#0A0908"
              />
              <path
                d="M13.3055 32.1464L12.4618 32.9873L0.707492 21.1932L1.55115 20.3523L13.3055 32.1464Z"
                fill="#0A0908"
                stroke="#0A0908"
              />
              <path
                d="M13.4517 10.1113L12.6191 9.28157L0.707121 21.2329L1.53969 22.0626L13.4517 10.1113Z"
                fill="#0A0908"
                stroke="#0A0908"
              />
            </svg>
          </button>

          <button
            onClick={handleNext}
            disabled={isLast}
            className="p-2 transition-transform duration-300 hover:scale-105 active:scale-95 disabled:opacity-30 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed outline-none focus-visible:ring-2 focus-visible:ring-[#5e503f]/50 rounded-full"
            aria-label="Next testimonial"
          >
            <svg
              width="44"
              height="43"
              viewBox="52 0 44 43"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M93.8997 22.1032L93.8926 20.9199L53.702 20.6251L53.709 21.8084L93.8997 22.1032Z"
                fill="#0A0908"
                stroke="#0A0908"
              />
              <path
                d="M82.9223 32.1464L83.7659 32.9873L95.5202 21.1932L94.6766 20.3523L82.9223 32.1464Z"
                fill="#0A0908"
                stroke="#0A0908"
              />
              <path
                d="M82.7761 10.1113L83.6086 9.28157L95.5206 21.2329L94.6881 22.0626L82.7761 10.1113Z"
                fill="#0A0908"
                stroke="#0A0908"
              />
            </svg>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
