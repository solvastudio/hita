import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Define tab types
type TabKey = 'Private Spaces' | 'Outdoor Living' | 'Service & Experience' | 'Design & Atmosphere' | 'Modern Comfort'

interface AmenityItem {
  name: string
  icon: string | React.ReactNode
}

interface TabContent {
  title: string
  description: string
  items: AmenityItem[]
  images: {
    main: string
    sub1: string
    sub2: string
    side: string
  }
}

export default function AmenitiesSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('Private Spaces')

  // Icons for Private Spaces
  const privateSpacesIcons = {
    pool: '/assets/amenities/icon-pool.svg',
    bath: '/assets/amenities/icon-bath.svg',
    bed: '/assets/amenities/icon-bed.svg',
    size: '/assets/amenities/icon-size.svg',
  }

  // Custom Inline SVGs for other categories
  const customIcons = {
    pavilion: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M3 22V10l9-6 9 6v12M12 4v18M3 10h18" />
      </svg>
    ),
    garden: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7z" />
        <path d="M12 22V12M12 15c2 0 4-1.5 4-3M12 18c-2 0-4-1.5-4-3" />
      </svg>
    ),
    deck: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
      </svg>
    ),
    shower: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M4 4h16v2H4zM12 6v8M8 14h8M6 18c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v2H6v-2zM9 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM15 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
      </svg>
    ),
    butler: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M12 22a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v4l3 3M12 2v2M12 20v2M20 12h2M2 12h2" />
      </svg>
    ),
    chef: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M6 18V6a6 6 0 1 1 12 0v12M3 18h18v2H3zM12 2v4" />
      </svg>
    ),
    concierge: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path d="m16.2 7.8-2 4.2-4.2 2-4.2-2 2-4.2z" />
      </svg>
    ),
    housekeeping: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="m12 3-1.9 1.2a10 10 0 0 0-4.3 8.3c0 4.1 2.8 7.6 6.2 7.6s6.2-3.5 6.2-7.6c0-3.6-1.7-6.8-4.3-8.3z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    material: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M20 7h-9L9.4 4.5A2 2 0 0 0 7.7 3H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
      </svg>
    ),
    ceiling: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M17 11V4h-3M7 11V6h3M12 2v20M2 17h20M2 22h20" />
      </svg>
    ),
    lighting: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4" />
      </svg>
    ),
    acoustic: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5zm-18 0a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z" />
      </svg>
    ),
    controls: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="18" r="1" />
      </svg>
    ),
    wifi: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M12 20h.01M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 14 0M1.5 9.5a15 15 0 0 1 21 0" />
      </svg>
    ),
    sound: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M11 5 6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    ),
    climate: (
      <svg className="w-[30px] h-[30px] stroke-black fill-none stroke-[1.5]" viewBox="0 0 24 24">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  }

  // Content data for each tab
  const tabContentMap: Record<TabKey, TabContent> = {
    'Private Spaces': {
      title: 'Private Spaces',
      description: 'We believe that true luxury lies in balance — between design and nature, stillness and experience. Each villa is carefully curated to reflect a deeper sense of peace,',
      items: [
        { name: 'Private Pool', icon: privateSpacesIcons.pool },
        { name: '3 En-suite Bathroom', icon: privateSpacesIcons.bath },
        { name: '3 Refined Bedrooms', icon: privateSpacesIcons.bed },
        { name: '450 m² Building Size', icon: privateSpacesIcons.size },
      ],
      images: {
        main: '/assets/amenities/bedroom.png',
        sub1: '/assets/amenities/living-room.png',
        sub2: '/assets/amenities/pool-dining.png',
        side: '/assets/amenities/bathroom.png',
      },
    },
    'Outdoor Living': {
      title: 'Outdoor Living',
      description: 'Designed to blur the line between indoor comfort and natural beauty. Experience open-air lounges, landscaped gardens, and pristine terrace views that embrace the Balinese climate.',
      items: [
        { name: 'Open-Air Pavilion', icon: customIcons.pavilion },
        { name: 'Landscaped Tropical Garden', icon: customIcons.garden },
        { name: 'Sunset Viewing Deck', icon: customIcons.deck },
        { name: 'Outdoor Shower & Lounge', icon: customIcons.shower },
      ],
      images: {
        // Reuse for other tabs as placeholders, but we can style or overlay nicely
        main: '/assets/amenities/pool-dining.png',
        sub1: '/assets/amenities/living-room.png',
        sub2: '/assets/amenities/bedroom.png',
        side: '/assets/amenities/bathroom.png',
      },
    },
    'Service & Experience': {
      title: 'Service & Experience',
      description: 'Our dedicated team ensures every aspect of your stay is effortless. From private culinary experiences to personalized concierge services, we curate every detail of your visit.',
      items: [
        { name: '24/7 Butler Service', icon: customIcons.butler },
        { name: 'In-Villa Private Chef', icon: customIcons.chef },
        { name: 'Concierge & Activity Planning', icon: customIcons.concierge },
        { name: 'Daily Housekeeping', icon: customIcons.housekeeping },
      ],
      images: {
        main: '/assets/amenities/living-room.png',
        sub1: '/assets/amenities/bedroom.png',
        sub2: '/assets/amenities/pool-dining.png',
        side: '/assets/amenities/bathroom.png',
      },
    },
    'Design & Atmosphere': {
      title: 'Design & Atmosphere',
      description: 'Crafted with natural materials, local wood, and premium textures. Every corner is designed to create a sense of grounded tranquility, harmony, and elegant warmth.',
      items: [
        { name: 'Locally-Sourced Wood & Stone', icon: customIcons.material },
        { name: 'High Cathedral Ceilings', icon: customIcons.ceiling },
        { name: 'Ambient Smart Lighting', icon: customIcons.lighting },
        { name: 'Acoustic Insulation', icon: customIcons.acoustic },
      ],
      images: {
        main: '/assets/amenities/bathroom.png',
        sub1: '/assets/amenities/living-room.png',
        sub2: '/assets/amenities/bedroom.png',
        side: '/assets/amenities/pool-dining.png',
      },
    },
    'Modern Comfort': {
      title: 'Modern Comfort',
      description: 'State-of-the-art amenities integrated seamlessly into quiet luxury. High-speed connectivity, premium entertainment, and climate control at your fingertips.',
      items: [
        { name: 'Smart Home Controls', icon: customIcons.controls },
        { name: 'High-Speed Wi-Fi 6', icon: customIcons.wifi },
        { name: 'Premium Sound System', icon: customIcons.sound },
        { name: 'Automated Climate Zones', icon: customIcons.climate },
      ],
      images: {
        main: '/assets/amenities/bedroom.png',
        sub1: '/assets/amenities/pool-dining.png',
        sub2: '/assets/amenities/living-room.png',
        side: '/assets/amenities/bathroom.png',
      },
    },
  }

  const currentTab = tabContentMap[activeTab]

  const categories: TabKey[] = [
    'Private Spaces',
    'Outdoor Living',
    'Service & Experience',
    'Design & Atmosphere',
    'Modern Comfort',
  ]

  // Animation configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  }

  const imageContainerVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  }

  return (
    <section id="amenities" className="w-full bg-[#f5f5f5] px-6 pt-20 md:px-12 lg:px-16 lg:pt-32 flex justify-center overflow-hidden">
      <div className="mx-auto w-full max-w-7xl flex flex-col gap-12 lg:gap-20 items-start">
        
        {/* Header row */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
          className="w-full flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between border-b border-black/5 pb-8"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-[10px] shrink-0">
            <img src="/assets/amenities/dot.svg" className="w-[10px] h-[10px] select-none" alt="" />
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-sm lg:text-base uppercase tracking-wider text-[#c6ac8f] select-none">
              Amenities
            </span>
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="font-['Canela_Condensed_Trial','Fraunces',serif] font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-black tracking-tight leading-tight w-full lg:max-w-3xl"
          >
            Curated For Effortless Comfort And Quiet Luxury
          </motion.h2>
        </motion.div>

        {/* Categories Tab Bar for Mobile/Tablet */}
        <div className="w-full lg:hidden overflow-x-auto pb-4 scrollbar-none flex gap-4 border-b border-black/5">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`whitespace-nowrap px-4 py-2 rounded-full font-['Plus_Jakarta_Sans',sans-serif] text-sm font-medium tracking-tight transition-all duration-300 ${
                activeTab === category
                  ? 'bg-[#5e503f] text-white shadow-sm'
                  : 'bg-black/5 text-[#5e503f]/60 hover:bg-black/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Content Layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* 1. Left side: Grid of images */}
          <div className="w-full lg:col-span-6 xl:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={imageContainerVariants}
                className="w-full flex flex-col gap-4"
              >
                {/* Main Top Image */}
                <div className="w-full h-[250px] sm:h-[380px] lg:h-[400px] xl:h-[423px] overflow-hidden rounded-2xl shadow-sm relative group">
                  <img
                    src={currentTab.images.main}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    alt={`${activeTab} Main`}
                  />
                  <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0" />
                </div>

                {/* Bottom Images Row */}
                <div className="w-full grid grid-cols-12 gap-4">
                  {/* Sub-column 1 (stacked two images) */}
                  <div className="col-span-7 flex flex-col gap-4">
                    <div className="w-full h-[120px] sm:h-[180px] lg:h-[165px] xl:h-[184px] overflow-hidden rounded-2xl shadow-sm relative group">
                      <img
                        src={currentTab.images.sub1}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        alt={`${activeTab} Sub 1`}
                      />
                    </div>
                    <div className="w-full h-[100px] sm:h-[150px] lg:h-[135px] xl:h-[151px] overflow-hidden rounded-2xl shadow-sm relative group">
                      <img
                        src={currentTab.images.sub2}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        alt={`${activeTab} Sub 2`}
                      />
                    </div>
                  </div>

                  {/* Sub-column 2 (one taller image) */}
                  <div className="col-span-5">
                    <div className="w-full h-[236px] sm:h-[346px] lg:h-[316px] xl:h-[345px] overflow-hidden rounded-2xl shadow-sm relative group">
                      <img
                        src={currentTab.images.side}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        alt={`${activeTab} Side`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 2. Middle side: Content Description & Details */}
          <div className="w-full lg:col-span-4 xl:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h3 className="font-['Canela_Condensed_Trial','Fraunces',serif] font-light text-3xl md:text-4xl text-black tracking-tight mb-4">
                    {currentTab.title}
                  </h3>
                  <p className="font-['Plus_Jakarta_Sans',sans-serif] font-normal text-base md:text-lg text-neutral-600 leading-relaxed">
                    {currentTab.description}
                  </p>
                </div>

                {/* Amenity Features List */}
                <div className="flex flex-col w-full mt-4">
                  {currentTab.items.map((item, idx) => (
                    <div key={item.name} className="flex flex-col w-full">
                      <div className="flex items-center gap-5 py-5">
                        <div className="w-[30px] h-[30px] flex items-center justify-center shrink-0">
                          {typeof item.icon === 'string' ? (
                            <img src={item.icon} alt="" className="w-full h-full object-contain filter-none" />
                          ) : (
                            item.icon
                          )}
                        </div>
                        <span className="font-['Plus_Jakarta_Sans',sans-serif] font-normal text-base md:text-lg text-black tracking-tight">
                          {item.name}
                        </span>
                      </div>
                      {idx < currentTab.items.length - 1 && (
                        <div className="w-full h-[1px] bg-black/10" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3. Right side: Desktop Vertical Sidebar Categories */}
          <div className="hidden lg:flex lg:col-span-2 xl:col-span-2 flex-col gap-6 items-end text-right h-full justify-start pt-2">
            <span className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-xs uppercase tracking-widest text-[#5e503f]/40 mb-4 block select-none">
              Explore Categories
            </span>
            {categories.map((category) => {
              const isActive = activeTab === category
              return (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`font-['Plus_Jakarta_Sans',sans-serif] text-base xl:text-lg tracking-tight transition-all duration-300 w-full text-right py-1 relative ${
                    isActive
                      ? 'text-[#5e503f] font-semibold scale-105'
                      : 'text-[#5e503f]/40 hover:text-[#5e503f]'
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryIndicator"
                      className="absolute right-[-12px] top-1/2 -translate-y-1/2 w-1 h-5 bg-[#5e503f] rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
