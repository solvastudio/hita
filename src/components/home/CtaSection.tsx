import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Variabel animasi scroll (Framer Motion)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function CtaSection() {
  return (
    <section id="cta" className="w-full flex flex-col lg:flex-row overflow-hidden">
      
      {/* === KOLOM KIRI === */}
      <motion.div 
        className="relative w-full lg:w-1/2 min-h-[500px] sm:min-h-[600px] lg:min-h-[800px] xl:min-h-[900px] flex flex-col justify-center px-8 py-16 sm:px-12 lg:px-16 xl:px-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* Background Image Kiri */}
        <img 
          src="/assets/cta/cta-left.png" 
          alt="Speak with us background" 
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        {/* Overlay Gelap (Untuk memastikan teks putih mudah dibaca di atas gambar) */}
        <div className="absolute inset-0 bg-black/10 z-0" />

        {/* Konten Teks Kiri */}
        <div className="relative z-10 flex flex-col gap-8 max-w-[600px]">
          <motion.h2 
            variants={itemVariants}
            className="font-['Canela_Condensed_Trial','Fraunces',serif] font-normal text-6xl sm:text-[80px] lg:text-[96px] text-white leading-[1.1] capitalize tracking-[-1.92px]"
          >
            Speak With Us
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-lg sm:text-xl lg:text-[24px] text-white leading-relaxed tracking-[-0.48px] max-w-md"
          >
            Every element is thoughtfully considered to enhance a sense of balance and ease.
          </motion.p>
          
          <motion.div variants={itemVariants} className="mt-4">
            {/* Tombol Contact Us (Custom Link) */}
            <a href="#contact" className="group inline-flex flex-col w-max">
              <div className="flex items-center justify-between gap-4 pb-2">
                <span className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-lg sm:text-xl lg:text-[24px] text-white tracking-[-0.48px]">
                  Contact Us
                </span>
                <ArrowUpRight className="text-white w-6 h-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <div className="h-[1px] w-full bg-white transition-all duration-300 opacity-80" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* === KOLOM KANAN === */}
      <motion.div 
        className="relative w-full lg:w-1/2 min-h-[500px] sm:min-h-[600px] lg:min-h-[800px] xl:min-h-[900px] flex flex-col justify-end px-8 py-16 sm:px-12 lg:px-16 xl:px-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* Background Image Kanan */}
        <img 
          src="/assets/cta/cta-right.png" 
          alt="Villa room interior" 
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        {/* Overlay Gelap (Untuk kontras teks putih) */}
        <div className="absolute inset-0 bg-black/20 z-0" />

        {/* Konten Teks Kanan */}
        <motion.div 
          variants={itemVariants}
          className="relative z-10 w-full flex justify-end"
        >
          <p className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-base sm:text-lg lg:text-[24px] text-white leading-relaxed text-right tracking-[-0.48px] max-w-[650px]">
            Every element is thoughtfully considered to enhance a sense of balance and ease. From private spaces to personalized service, each detail is designed to offer a seamless and refined living experience.
          </p>
        </motion.div>
      </motion.div>

    </section>
  );
}
