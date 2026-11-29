'use client'

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { formatPrice } from '@frontend/utils'

interface SignatureScent {
  id: string
  slug: string
  name: string
  category: string
  notes: string
  topNotes: string[]
  price: number
  sizeMl: number
  image: string
  mood: string
}

const signatureProducts: SignatureScent[] = [
  {
    id: 'noir',
    slug: 'noir-absolut',
    name: 'Noir Absolut',
    category: 'Men',
    notes: 'Smoky oud, aged leather, saffron',
    topNotes: ['Black Pepper', 'Cardamom', 'Bergamot'],
    price: 3800,
    sizeMl: 50,
    image: '/products/red-driftwood.jpg',
    mood: 'Dark Woods & Smoky Resin',
  },
  {
    id: 'jasmin',
    slug: 'jasmin-de-nuit',
    name: 'Jasmin de Nuit',
    category: 'Women',
    notes: 'Night jasmine, rose de mai, sandalwood',
    topNotes: ['Bergamot', 'Pink Pepper', 'Green Leaves'],
    price: 3900,
    sizeMl: 50,
    image: '/products/green-bottle.jpg',
    mood: 'Opulent Nocturnal Floral',
  },
  {
    id: 'velvet',
    slug: 'velvet-oud',
    name: 'Velvet Oud',
    category: 'Women',
    notes: 'Rose absolute, rare oud, vanilla',
    topNotes: ['Rose Absolute', 'Saffron', 'Black Pepper'],
    price: 4500,
    sizeMl: 50,
    image: '/products/red-woodchips.jpg',
    mood: 'Velvety Oriental Luxury',
  },
  {
    id: 'sel-marin',
    slug: 'sel-marin',
    name: 'Sel Marin',
    category: 'Unisex',
    notes: 'Sea salt, driftwood, warm ambergris',
    topNotes: ['Sea Salt', 'Ozonic Mist', 'Lemon'],
    price: 2900,
    sizeMl: 50,
    image: '/products/blue-bottle.jpg',
    mood: 'Mineral Coastal Dusk',
  },
  {
    id: 'lilas',
    slug: 'lilas-nacre',
    name: 'Lilas Nacré',
    category: 'Women',
    notes: 'Spring lilac, peony, white cedar',
    topNotes: ['Lilac', 'Peach', 'Green Leaves'],
    price: 1700,
    sizeMl: 30,
    image: '/products/purple-bottle.jpg',
    mood: 'Airy Luminous Petals',
  },
]

export function HeroSection() {
  const [activeId, setActiveId] = useState<string>('noir')
  const heroRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '10%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.01, prefersReducedMotion ? 1.01 : 1.06])

  const activeScent = signatureProducts.find((p) => p.id === activeId) ?? signatureProducts[0]

  return (
    <section
      ref={heroRef}
      className="w-full flex flex-col items-center justify-center pt-[88px] sm:pt-[96px] px-4 sm:px-6 lg:px-8 bg-page-bg pb-12"
      aria-label="Zafiro Scents Atelier Hero"
    >
      {/* Framed Editorial Hero Stage */}
      <div className="w-full max-w-[1240px] mx-auto rounded-t-3xl relative overflow-hidden bg-hero-bg min-h-[560px] sm:min-h-0 sm:aspect-[16/10] md:aspect-[16/9] lg:aspect-[21/10] shadow-[0_28px_70px_-24px_rgba(35,16,8,0.3)] border border-b-0 border-[#D9B7A3]/60">
        {/* Layer 0: High-Resolution Atelier Bottle Photography */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="absolute inset-0 w-full h-full z-0 will-change-transform"
        >
          <div className="w-full h-full relative">
            <Image
              src="/hero/zafiro-peach-duo-hero.jpg"
              alt="Zafiro Scents artisanal luxury perfume bottles"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1240px"
              className="object-cover object-center sm:object-[75%_center] lg:object-right"
            />
          </div>
        </motion.div>

        {/* Soft, warm editorial scrims for crystal-clear text readability */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#F7E7DA] via-[#F7E7DA]/75 to-transparent sm:hidden z-10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute inset-y-0 left-0 w-[65%] lg:w-[50%] bg-gradient-to-r from-[#F4E3D5]/90 via-[#F4E3D5]/50 to-transparent z-10 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 rounded-t-3xl ring-1 ring-inset ring-white/35 z-20 pointer-events-none"
          aria-hidden="true"
        />

        {/* Left Editorial Content */}
        <div className="absolute inset-x-0 bottom-0 px-6 pb-8 sm:inset-auto sm:bottom-[12%] sm:left-[5%] sm:px-0 sm:pb-0 sm:w-[62%] md:w-[50%] lg:w-[42%] z-30 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3.5 items-center text-center sm:items-start sm:text-left"
          >
            {/* Atelier Crest Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-white/80 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span className="text-[10px] tracking-[0.26em] text-[#3A1B10] uppercase font-semibold">
                Haute Parfumerie · Private Reserve
              </span>
            </div>

            {/* Main Brand Title */}
            <div className="space-y-1">
              <h1
                className="font-display text-[#231008] leading-[1.04] tracking-tight text-balance"
                style={{ fontSize: 'clamp(2.4rem, 4.4vw + 0.6rem, 4.1rem)' }}
              >
                ZAFIRO SCENTS
              </h1>
              <p className="font-display italic text-[#4A2415] text-lg sm:text-xl font-light tracking-wide">
                Artisanal Extraits de Parfum
              </p>
            </div>

            {/* Poetic description */}
            <p className="text-xs sm:text-sm text-[#4A2415]/90 leading-relaxed max-w-[360px]">
              Small-batch formulations hand-poured in Lahore. Composed with rare botanicals, six-week slow maceration, and quiet permanence.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3.5 mt-2 w-full sm:w-auto">
              <Link
                href="/shop"
                className="btn-sheen group w-full sm:w-auto justify-center bg-[#231008] hover:bg-[#3A1B10] text-[#FBEFE6] px-7 py-3.5 rounded-lg text-xs tracking-[0.18em] uppercase font-semibold transition-all duration-300 hover:-translate-y-[2px] shadow-[0_14px_30px_-10px_rgba(35,16,8,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent flex items-center gap-2.5"
              >
                Explore Collection
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>

              <Link
                href={`/product/${activeScent.slug}`}
                className="group inline-flex items-center gap-2 text-[#231008] text-xs tracking-[0.16em] uppercase font-semibold py-2 px-1 border-b border-[#231008]/50 hover:border-[#231008] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <span>Discover {activeScent.name}</span>
                <span className="text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Signature Selector Dock — Clean, Static & Responsive */}
      <div className="w-full max-w-[1240px] mx-auto bg-rail-bg rounded-b-3xl p-4 sm:p-5 relative z-20 shadow-[0_24px_50px_-24px_rgba(30,18,13,0.5)] border-t border-white/10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Label + Active Note Overview */}
          <div className="flex items-center gap-3 flex-none">
            <span className="w-2 h-2 rounded-full bg-[#E29A73]" aria-hidden="true" />
            <div>
              <p className="text-[10px] tracking-[0.24em] text-[#F1C3A5] uppercase font-semibold">
                Signature Portfolio
              </p>
              <p className="text-xs text-[#C9A796] mt-0.5 hidden sm:block">
                Select a fragrance to preview notes & dossier
              </p>
            </div>
          </div>

          {/* Interactive Fragrance Pills Grid */}
          <div className="w-full lg:w-auto flex items-center gap-2.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {signatureProducts.map((product) => {
              const isSelected = activeId === product.id
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setActiveId(product.id)}
                  aria-pressed={isSelected}
                  className={`flex-none px-3.5 py-2.5 rounded-xl flex items-center gap-3 transition-all duration-200 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E29A73] ${
                    isSelected
                      ? 'bg-[#3A2820] border border-[#E29A73] shadow-[0_0_24px_-6px_rgba(226,154,115,0.5)]'
                      : 'bg-rail-card border border-white/5 hover:bg-rail-card-active hover:border-white/15'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden relative flex-none ring-1 ring-white/15">
                    <Image src={product.image} alt={product.name} fill sizes="32px" className="object-cover" />
                  </div>
                  <div className="flex flex-col min-w-0 pr-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] text-rail-text font-semibold whitespace-nowrap">
                        {product.name}
                      </span>
                      <span className="text-[10px] text-[#E29A73] font-medium tabular-nums">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    <span className="text-[10px] text-rail-muted truncate max-w-[130px]">
                      {product.category} · {product.mood}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Fast Link to Selected Fragrance */}
          <Link
            href={`/product/${activeScent.slug}`}
            className="hidden xl:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#F1C3A5] hover:text-white transition-colors flex-none"
          >
            <span>Dossier</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
