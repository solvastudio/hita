import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#/components/ui/accordion";

// Static FAQ Data
const faqData = [
  {
    value: "item-1",
    question: "What time are check-in and check-out?",
    answer:
      "Our standard check-in time is 2:00 PM and check-out is at 12:00 PM. Early check-in or late check-out is subject to availability.",
  },
  {
    value: "item-2",
    question: "Is the villa fully private?",
    answer:
      "Yes, the entire villa and its facilities, including the pool and garden, are fully private and exclusively yours during your stay.",
  },
  {
    value: "item-3",
    question: "Do you provide daily housekeeping?",
    answer:
      "Yes, complimentary daily housekeeping is provided to ensure your stay remains comfortable and pristine.",
  },
  {
    value: "item-4",
    question: "Are meals available at the villa?",
    answer:
      "We offer an in-villa private chef upon request, and a curated menu is available for breakfast, lunch, and dinner.",
  },
  {
    value: "item-5",
    question: "Is airport transfer available?",
    answer:
      "Yes, we can arrange VIP airport transfers for an additional fee. Please inform us of your flight details in advance.",
  },
  {
    value: "item-6",
    question: "Is the villa suitable for families or groups?",
    answer:
      "Absolutely! The spacious layout and multiple bedrooms make it perfect for families, couples, or groups of friends.",
  },
  {
    value: "item-7",
    question: "How can I make a reservation?",
    answer:
      "Reservations can be made directly through our website or by contacting our team. We are here to assist you in creating a stay tailored to your needs.",
  },
];

// Scroll animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="w-full bg-[#f5f5f5] py-[40px] px-6 md:px-12 xl:px-[53px] overflow-hidden flex justify-center"
    >
      <motion.div
        className="mx-auto w-full max-w-[1440px] flex flex-col lg:flex-row gap-16 lg:gap-24 items-start"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* === LEFT COLUMN (Header & Images) === */}
        <div className="w-full lg:w-[45%] flex flex-col gap-12">
          {/* Header Text */}
          <div className="flex flex-col gap-4">
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3"
            >
              <div className="w-[10px] h-[10px] rounded-full bg-[#c6ac8f]" />
              <span className="font-['Plus_Jakarta_Sans',sans-serif] font-medium text-sm lg:text-base uppercase tracking-wider text-[#c6ac8f]">
                Frequently Asked Questions
              </span>
            </motion.div>
            <motion.h2
              variants={itemVariants}
              className="font-canela font-light text-4xl sm:text-5xl lg:text-[64px] text-[#0a0908] leading-tight tracking-tight capitalize"
            >
              Everything you need to know, simply answered
            </motion.h2>
          </div>

          {/* Images Layout */}
          <motion.div
            variants={itemVariants}
            className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] mt-4"
          >
            {/* Left Image (Large) */}
            <img
              src="/assets/faq/faq-img-1.png"
              alt="Villa details"
              className="absolute left-0 top-0 w-[55%] sm:w-[50%] lg:w-[353px] h-[85%] lg:h-[498px] object-cover rounded-2xl shadow-sm z-10"
            />
            {/* Right Image (Small, placed lower) */}
            <img
              src="/assets/faq/faq-img-2.png"
              alt="Villa amenities"
              className="absolute right-0 bottom-0 w-[55%] sm:w-[50%] lg:w-[314px] h-[65%] lg:h-[264px] object-cover rounded-2xl shadow-sm z-20"
            />
          </motion.div>
        </div>

        {/* === RIGHT COLUMN (Accordion FAQ) === */}
        <motion.div
          variants={itemVariants}
          className="w-full lg:w-[55%] flex flex-col mt-4 lg:mt-0"
        >
          <Accordion
            type="single"
            collapsible
            className="w-full flex flex-col gap-4"
          >
            {faqData.map((faq) => (
              <AccordionItem
                key={faq.value}
                value={faq.value}
                className="border-none bg-transparent"
              >
                {/* Trigger / Question Header */}
                <AccordionTrigger className="flex justify-between items-center py-6 hover:no-underline text-left">
                  <span className="font-canela font-medium text-2xl lg:text-[28px] text-[#0a0908] tracking-wide pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>

                {/* Content / Answer */}
                <AccordionContent className="pt-4 pb-6">
                  <p className="font-['Plus_Jakarta_Sans',sans-serif] text-base lg:text-lg text-[#0a0908]/80 leading-relaxed font-normal">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </motion.div>
    </section>
  );
}
