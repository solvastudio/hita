import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email) {
      setFormSubmitted(true)
      setTimeout(() => {
        setFormSubmitted(false)
        setFormData({ name: '', email: '', message: '' })
      }, 3000)
    }
  }

  return (
    <section id="contact" className="relative w-full bg-[#0e0d0c] px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          
          {/* Contact Details */}
          <div className="flex flex-col justify-between gap-12">
            <div className="flex flex-col gap-6">
              <span className="font-serif text-sm text-neutral-500 tracking-wider">CONTACT</span>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-white leading-none">Get in Touch</h2>
              <p className="text-neutral-400 text-base font-light max-w-md mt-2 leading-relaxed">
                Have a question about sizing, custom fittings, or our collection? Send us a message, and our studio assistant will assist you shortly.
              </p>
            </div>

            <div className="flex flex-col gap-6 text-sm text-neutral-400 font-light border-t border-white/5 pt-8">
              <div>
                <h5 className="text-white font-medium mb-1 font-serif">Studio Location</h5>
                <p>Jl. Setiabudi Indah No. 44, Bandung, Indonesia</p>
              </div>
              <div>
                <h5 className="text-white font-medium mb-1 font-serif">General Inquiries</h5>
                <p className="hover:text-white transition-colors"><a href="mailto:studio@hita.com">studio@hita.com</a></p>
              </div>
            </div>
          </div>

          {/* Interactive Form */}
          <div className="bg-[#0a0908] p-8 md:p-10 rounded-sm border border-white/5 shadow-xl">
            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <span className="font-serif text-4xl text-[#4fb8b2] mb-4">✓</span>
                <h4 className="font-serif text-xl text-white mb-2">Thank You</h4>
                <p className="text-neutral-400 text-sm font-light">Your message has been sent. We will respond within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs text-neutral-400 uppercase tracking-wider font-medium">Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#121110] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-white transition-colors duration-300 font-light text-sm"
                    placeholder="Your Name"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs text-neutral-400 uppercase tracking-wider font-medium">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#121110] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-white transition-colors duration-300 font-light text-sm"
                    placeholder="your.email@address.com"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs text-neutral-400 uppercase tracking-wider font-medium">Message (Optional)</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#121110] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-white transition-colors duration-300 font-light text-sm resize-none"
                    placeholder="How can we assist you?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-white text-black text-sm uppercase tracking-widest font-medium rounded-sm hover:bg-neutral-200 active:bg-neutral-300 transition-colors duration-300 mt-2"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
