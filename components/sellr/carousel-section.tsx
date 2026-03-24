"use client"

import { useState, useEffect } from "react"
import { AnimatedSection } from "./animated-section"

// SVG Chart components
function RevenueChart() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <defs>
        <linearGradient id="revGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#c4724a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#c4724a" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[0, 1, 2, 3, 4].map(i => (
        <line key={i} x1="40" y1={60 + i * 50} x2="380" y2={60 + i * 50} stroke="#2a1a14" strokeOpacity="0.1" strokeWidth="1" />
      ))}
      {/* Chart area fill */}
      <path 
        d="M40 260 L80 240 L140 200 L200 180 L260 120 L320 80 L380 40 L380 260 Z" 
        fill="url(#revGrad)"
      />
      {/* Chart line */}
      <path 
        d="M40 260 L80 240 L140 200 L200 180 L260 120 L320 80 L380 40" 
        stroke="#c4724a" 
        strokeWidth="4" 
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Data points */}
      {[[40, 260], [80, 240], [140, 200], [200, 180], [260, 120], [320, 80], [380, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#c4724a" stroke="#f0ede8" strokeWidth="2" />
      ))}
      {/* Labels */}
      <text x="200" y="290" fill="#2a1a14" fontSize="14" textAnchor="middle" fontWeight="600">Revenue Growth</text>
    </svg>
  )
}

function SalesFunnel() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <defs>
        <linearGradient id="funnelGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2d3a45" />
          <stop offset="100%" stopColor="#4a5a65" />
        </linearGradient>
        <linearGradient id="funnelGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c4724a" />
          <stop offset="100%" stopColor="#d4825a" />
        </linearGradient>
        <linearGradient id="funnelGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1a5c3a" />
          <stop offset="100%" stopColor="#2a7c5a" />
        </linearGradient>
      </defs>
      {/* Funnel stages */}
      <path d="M50 40 L350 40 L310 100 L90 100 Z" fill="url(#funnelGrad1)" />
      <path d="M90 110 L310 110 L270 170 L130 170 Z" fill="url(#funnelGrad2)" />
      <path d="M130 180 L270 180 L230 240 L170 240 Z" fill="url(#funnelGrad3)" />
      {/* Labels */}
      <text x="200" y="75" fill="white" fontSize="12" textAnchor="middle" fontWeight="500">Visitors: 10,000</text>
      <text x="200" y="145" fill="white" fontSize="12" textAnchor="middle" fontWeight="500">Leads: 2,500</text>
      <text x="200" y="215" fill="white" fontSize="12" textAnchor="middle" fontWeight="500">Customers: 500</text>
      <text x="200" y="280" fill="#2a1a14" fontSize="14" textAnchor="middle" fontWeight="600">Sales Funnel</text>
    </svg>
  )
}

function MonthlyGrowth() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      {/* Grid lines */}
      {[0, 1, 2, 3, 4].map(i => (
        <line key={i} x1="40" y1={50 + i * 50} x2="380" y2={50 + i * 50} stroke="#2a1a14" strokeOpacity="0.1" strokeWidth="1" />
      ))}
      {/* Bars */}
      {[
        { x: 60, h: 80, color: '#2d3a45', label: 'Jan' },
        { x: 110, h: 100, color: '#2d3a45', label: 'Feb' },
        { x: 160, h: 130, color: '#2d3a45', label: 'Mar' },
        { x: 210, h: 120, color: '#c4724a', label: 'Apr' },
        { x: 260, h: 170, color: '#c4724a', label: 'May' },
        { x: 310, h: 200, color: '#1a5c3a', label: 'Jun' },
      ].map((bar, i) => (
        <g key={i}>
          <rect 
            x={bar.x} 
            y={250 - bar.h} 
            width="35" 
            height={bar.h} 
            fill={bar.color}
            rx="4"
          />
          <text x={bar.x + 17} y="270" fill="#2a1a14" fontSize="11" textAnchor="middle">{bar.label}</text>
        </g>
      ))}
      <text x="200" y="290" fill="#2a1a14" fontSize="14" textAnchor="middle" fontWeight="600">Monthly Growth</text>
    </svg>
  )
}

const slides = [
  { component: RevenueChart, bg: "from-[#f5c5a3] to-[#e8b89a]" },
  { component: SalesFunnel, bg: "from-[#d4e5d4] to-[#c4d5c4]" },
  { component: MonthlyGrowth, bg: "from-[#d4dfe8] to-[#c4cfd8]" },
]

export function CarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* SVG Carousel */}
        <AnimatedSection animation="scaleIn">
          <div className="relative rounded-[24px] overflow-hidden mb-6 aspect-[4/3] md:aspect-[16/9]">
            {slides.map((slide, index) => {
              const SlideComponent = slide.component
              return (
                <div
                  key={index}
                  className={`absolute inset-0 bg-gradient-to-br ${slide.bg} p-8 md:p-12 transition-all duration-700 ${
                    index === activeIndex 
                      ? "opacity-100 scale-100" 
                      : "opacity-0 scale-105"
                  }`}
                >
                  <SlideComponent />
                </div>
              )
            })}
          </div>
        </AnimatedSection>

        {/* Dot Navigation */}
        <div className="flex justify-center gap-2 mb-12">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                index === activeIndex 
                  ? "bg-foreground w-8" 
                  : "bg-foreground/30 w-2.5 hover:bg-foreground/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Text Content */}
        <div className="text-center max-w-2xl mx-auto">
          <AnimatedSection animation="fadeIn">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-medium">
                Grow
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fadeInUp" delay={100}>
            <h3 className="text-2xl md:text-4xl lg:text-5xl font-light text-foreground leading-tight mb-4">
              Say yes to growing more.
            </h3>
          </AnimatedSection>
          <AnimatedSection animation="fadeInUp" delay={200}>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Set a revenue goal, and SELLR does the rest. Grow automatically, beat your targets, and hit your numbers every time.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
