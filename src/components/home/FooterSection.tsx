export default function FooterSection() {
  return (
    <footer className="w-full bg-[#6b3a2e] text-[#f6f3ee] px-6 py-12 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1440px] flex flex-col gap-12 lg:gap-20">
        
        {/* Top Section: Logo & Links Grid */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col gap-4 lg:gap-6 lg:w-1/4">
            <h1 className="font-serif text-6xl md:text-[96px] leading-none tracking-tight">HITA</h1>
            <div className="text-lg md:text-[20px] font-medium leading-snug">
              <p>Designed for stillness.</p>
              <p>Crafted with intention.</p>
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:w-3/4 lg:justify-items-end">
            
            {/* General */}
            <div className="flex flex-col gap-4 md:gap-8">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-lg uppercase tracking-wider">General</h3>
              <div className="flex flex-col gap-3 md:gap-4 text-base md:text-[20px] capitalize">
                <a href="#about" className="hover:text-white/70 transition-colors">About</a>
                <a href="#villas" className="hover:text-white/70 transition-colors">Our Villas</a>
                <a href="#experience" className="hover:text-white/70 transition-colors">The Experience</a>
                <a href="#amenities" className="hover:text-white/70 transition-colors">Amenities</a>
                <a href="#location" className="hover:text-white/70 transition-colors">Location</a>
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4 md:gap-8">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-lg uppercase tracking-wider">Contact</h3>
              <div className="flex flex-col gap-3 md:gap-4 text-base md:text-[20px]">
                <a href="tel:+6289078901" className="hover:text-white/70 transition-colors">+6289078901</a>
                <a href="mailto:hitamanagement@hita.com" className="hover:text-white/70 transition-colors lowercase">hitamanagement@hita.com</a>
              </div>
            </div>

            {/* Terms */}
            <div className="flex flex-col gap-4 md:gap-8">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-lg uppercase tracking-wider">Terms</h3>
              <div className="flex flex-col gap-3 md:gap-4 text-base md:text-[20px] capitalize">
                <a href="#terms" className="hover:text-white/70 transition-colors">Terms</a>
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-4 md:gap-8 lg:text-right">
              <h3 className="text-[rgba(246,243,238,0.8)] text-sm md:text-lg uppercase tracking-wider">Address</h3>
              <div className="text-base md:text-[20px] uppercase leading-snug">
                <p>Jalan Batu Bolong</p>
                <p>95XX</p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Section: Socials & Copyright */}
        <div className="flex flex-col gap-8">
          {/* Social Icons */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[20px] font-medium capitalize">Sosial</h3>
            <div className="flex items-center gap-6">
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/instagram.png" alt="Instagram" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/linkedin.png" alt="LinkedIn" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/facebook.png" alt="Facebook" className="w-full h-full object-contain" />
              </a>
              <a href="#" className="w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity">
                <img src="/assets/footer/x.png" alt="X (Twitter)" className="w-full h-full object-contain" />
              </a>
            </div>
          </div>

          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/20 mt-4"></div>

          {/* Copyright */}
          <p className="text-[rgba(246,243,238,0.5)] text-sm md:text-lg uppercase tracking-wide">
            2026, HITA ALL RIGHTS RESERVED
          </p>
        </div>

      </div>
    </footer>
  );
}
