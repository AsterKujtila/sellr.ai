"use client"

import { useState, useEffect, useRef } from "react"

const testimonials = [
  {
    quote: '"SELLR helped me 3x my Whop revenue in 6 weeks. It\'s like having a world-class sales consultant in your pocket — for free."',
    attr: "Marcus T. · Fitness Course Creator, Whop",
  },
  {
    quote: '"I rewrote my offer page using SELLR\'s suggestions and my conversion rate went from 1.1% to 4.3% in 10 days. Absolutely insane."',
    attr: "Jenna R. · Digital Templates Seller",
  },
  {
    quote: '"Every Whop seller needs SELLR. It caught things in my funnel I had been blind to for months. Worth every penny."',
    attr: "Alex L. · Online Community Builder",
  },
]

function HalftonePortrait() {
  return (
    <svg className="opacity-85" width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="pg" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#f5d5c5" />
          <stop offset="100%" stopColor="#e8b89a" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#pg)" />
      <g fill="#c4724a">
        {/* Head silhouette dots */}
        <circle cx="100" cy="55" r="3" opacity="0.7" />
        <circle cx="88" cy="60" r="2.5" opacity="0.8" />
        <circle cx="112" cy="60" r="2.5" opacity="0.8" />
        <circle cx="80" cy="70" r="2" opacity="0.9" />
        <circle cx="120" cy="70" r="2" opacity="0.9" />
        <circle cx="76" cy="82" r="2.5" opacity="0.8" />
        <circle cx="124" cy="82" r="2.5" opacity="0.8" />
        <circle cx="74" cy="95" r="2" opacity="0.7" />
        <circle cx="126" cy="95" r="2" opacity="0.7" />
        <circle cx="76" cy="108" r="2.5" opacity="0.8" />
        <circle cx="124" cy="108" r="2.5" opacity="0.8" />
        <circle cx="82" cy="120" r="2" opacity="0.9" />
        <circle cx="118" cy="120" r="2" opacity="0.9" />
        <circle cx="90" cy="130" r="3" opacity="0.8" />
        <circle cx="110" cy="130" r="3" opacity="0.8" />
        <circle cx="100" cy="132" r="2" opacity="0.6" />
        {/* Hair dots */}
        <circle cx="85" cy="48" r="3" opacity="0.9" />
        <circle cx="95" cy="44" r="2.5" opacity="0.9" />
        <circle cx="105" cy="44" r="2.5" opacity="0.9" />
        <circle cx="115" cy="48" r="3" opacity="0.9" />
        <circle cx="78" cy="56" r="2" opacity="0.7" />
        <circle cx="122" cy="56" r="2" opacity="0.7" />
        {/* Eye area */}
        <circle cx="90" cy="85" r="2.5" opacity="1" />
        <circle cx="110" cy="85" r="2.5" opacity="1" />
        <circle cx="86" cy="88" r="1.5" opacity="0.8" />
        <circle cx="94" cy="88" r="1.5" opacity="0.8" />
        <circle cx="106" cy="88" r="1.5" opacity="0.8" />
        <circle cx="114" cy="88" r="1.5" opacity="0.8" />
        {/* Cross marks */}
        <line x1="87" y1="103" x2="93" y2="103" stroke="#c4724a" strokeWidth="1.5" opacity="0.5" />
        <line x1="90" y1="100" x2="90" y2="106" stroke="#c4724a" strokeWidth="1.5" opacity="0.5" />
        <line x1="107" y1="103" x2="113" y2="103" stroke="#c4724a" strokeWidth="1.5" opacity="0.5" />
        <line x1="110" y1="100" x2="110" y2="106" stroke="#c4724a" strokeWidth="1.5" opacity="0.5" />
        {/* Neck/shoulder */}
        <circle cx="96" cy="142" r="2" opacity="0.6" />
        <circle cx="104" cy="142" r="2" opacity="0.6" />
        <circle cx="86" cy="150" r="2.5" opacity="0.7" />
        <circle cx="114" cy="150" r="2.5" opacity="0.7" />
        <circle cx="76" cy="158" r="2" opacity="0.6" />
        <circle cx="124" cy="158" r="2" opacity="0.6" />
        <circle cx="66" cy="166" r="2" opacity="0.5" />
        <circle cx="134" cy="166" r="2" opacity="0.5" />
      </g>
    </svg>
  )
}

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.12 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      goTo((current + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [current])

  const goTo = (index: number) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent(index)
      setAnimating(false)
    }, 200)
  }

  return (
    <section ref={ref} id="testimonials" className="bg-[#f0ede8] py-[120px] px-5 md:px-10 text-center">
      <h2
        className={`font-fraunces font-light text-[clamp(36px,5vw,60px)] tracking-[-0.03em] mb-12 text-[#2a1a14] transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        The internet has spoken
      </h2>

      {/* Controls */}
      <div
        className={`flex items-center justify-center gap-5 mb-8 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <button
          onClick={() => goTo((current - 1 + testimonials.length) % testimonials.length)}
          className="w-12 h-12 rounded-full border-2 border-dashed border-[#e0d8d0] bg-transparent flex items-center justify-center text-lg text-[#5a3a2e] transition-all duration-200 hover:border-[#c4724a] hover:text-[#c4724a] hover:scale-110"
        >
          &larr;
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-200 ${
                i === current ? "w-6 bg-[#c4724a]" : "w-2 bg-[#e0d8d0]"
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => goTo((current + 1) % testimonials.length)}
          className="w-12 h-12 rounded-full border-2 border-dashed border-[#e0d8d0] bg-transparent flex items-center justify-center text-lg text-[#5a3a2e] transition-all duration-200 hover:border-[#c4724a] hover:text-[#c4724a] hover:scale-110"
        >
          &rarr;
        </button>
      </div>

      {/* Card */}
      <div
        className={`max-w-[520px] mx-auto rounded-3xl overflow-hidden shadow-lg transition-all duration-700 ${
          visible ? "opacity-100 scale-100" : "opacity-0 scale-[0.92]"
        }`}
        style={{
          opacity: animating ? 0 : 1,
          transform: animating ? "translateX(20px)" : "translateX(0)",
          transition: "opacity 0.35s, transform 0.35s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div className="h-[220px] bg-gradient-to-br from-[#f5d5c5] to-[#e8b89a] flex items-center justify-center overflow-hidden">
          <HalftonePortrait />
        </div>
        <div className="bg-white px-8 py-7 border-t border-[#e0d8d0]">
          <p className="font-fraunces italic font-light text-lg text-[#2a1a14] leading-relaxed mb-4">
            {testimonials[current].quote}
          </p>
          <p className="font-figtree font-semibold text-xs text-[#8a7a74] tracking-[0.08em] uppercase">
            {testimonials[current].attr}
          </p>
        </div>
      </div>
    </section>
  )
}
