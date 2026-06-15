import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from '@tanstack/react-router'

export default function HomeHeader() {
  const [isOpen, setIsOpen] = useState(false)

  const menuVariants = {
    closed: {
      opacity: 0,
      y: '-100%',
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
        when: 'afterChildren',
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
        when: 'beforeChildren',
        staggerChildren: 0.08,
      },
    },
  }

  const linkVariants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
  }

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Service', href: '/#service' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Contact Us', href: '/#contact' },
  ]

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-8 md:px-12 md:py-10 xl:absolute xl:top-[47px] xl:left-[53px] xl:right-[53px] xl:h-[43px] xl:w-auto xl:p-0">
        {/* Logo */}
        <Link
          to="/"
          className="font-['Canela_Deck_Trial','Fraunces',serif] text-[36px] font-normal not-italic leading-normal text-white tracking-[-0.72px] no-underline select-none flex items-center h-[43px]"
        >
          HITA
        </Link>

        {/* Hamburger Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 flex h-4 w-10 flex-col justify-between p-0 focus:outline-none xl:my-auto"
          aria-label="Toggle Menu"
          aria-expanded={isOpen}
        >
          <motion.span
            animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="block h-[2px] w-full bg-white"
          />
          <motion.span
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="block h-[2px] w-full bg-white"
          />
          <motion.span
            animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="block h-[2px] w-full bg-white"
          />
        </button>
      </header>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0a0908]/95 backdrop-blur-md"
          >
            <nav className="flex flex-col items-center space-y-8 md:space-y-10">
              {links.map((link) => (
                <motion.div key={link.name} variants={linkVariants}>
                  <Link
                    to={link.href as any}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-3xl md:text-5xl font-light text-neutral-300 hover:text-white transition-colors duration-300 tracking-wide no-underline"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
