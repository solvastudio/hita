import { motion } from "framer-motion";

// Pastikan gambar ini sudah didownload dari Figma dan disimpan di folder public
const imgMap = "/assets/location/map.png";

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

export default function LocationSection() {
  return (
    <section id="location" className="w-full bg-[#5e503f] py-16 sm:py-20 lg:py-[40px] px-6 md:px-12 lg:px-[49px] flex flex-col items-center overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full max-w-[1440px] flex flex-col items-center gap-10 lg:gap-[80px]"
      >
        {/* Headings */}
        <div className="flex flex-col items-center gap-2.5">
          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#c6ac8f]" />
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-base lg:text-[20px] text-[#c6ac8f] tracking-[-0.02em]">
              Our Location
            </span>
          </motion.div>
          
          <motion.h2
            variants={itemVariants}
            className="font-canela text-4xl sm:text-5xl lg:text-[64px] font-light text-[#f5f5f5] text-center capitalize tracking-[-1.28px] leading-tight"
          >
            Your Destination Awaits
          </motion.h2>
        </div>

        {/* Map Image Container */}
        <motion.div
          variants={itemVariants}
          className="w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[782px] relative overflow-hidden bg-[#f5f5f5]"
        >
          <img
            src={imgMap}
            alt="Map showing our location"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
