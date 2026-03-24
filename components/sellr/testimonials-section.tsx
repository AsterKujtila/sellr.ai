"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { AnimatedSection } from "./animated-section"

const testimonials = [
  {
    quote: "SELLR completely changed how I run my Whop store. It told me exactly what to fix and my revenue doubled in 3 weeks.",
    name: "James K.",
    title: "Whop Seller",
  },
  {
    quote: "I had no idea my pricing was killing my conversions. SELLR spotted it in seconds.",
    name: "Maria T.",
    title: "Community Owner",
  },
  {
    quote: "It's like having a business coach available 24/7 for free. Genuinely insane.",
    name: "Alex R.",
    title: "Digital Creator",
  },
]

// SVG Halftone Portrait Component
function HalftonePortrait({ seed }: { seed: number }) {
  // Generate deterministic dot pattern based on seed
  const dots = []
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 10; col++) {
      // Create face-like pattern
      const x = 35 + col * 13
      const y = 30 + row * 13
      const distFromCenter = Math.sqrt(Math.pow(x - 100, 2) + Math.pow(y - 90, 2))
      
      // Face shape mask
      const inFace = distFromCenter < 60 + (row > 6 ? 10 : 0)
      // Hair area
      const inHair = row < 4 && distFromCenter < 55
      // Eyes area
      const isEye = (row === 4 || row === 5) && (col === 3 || col === 6)
      
      if (inFace || inHair) {
        const baseOpacity = inHair ? 0.7 : (isEye ? 0.9 : 0.3 + (row / 20))
        const size = inHair ? 4 : (isEye ? 5 : 3 + (seed % 2))
        
        dots.push(
          <circle
            key={`${row}-${col}`}
            cx={x + (seed * col) % 3}
            cy={y + (seed * row) % 3}
            r={size}
            fill="#2a1a14"
            fillOpacity={baseOpacity}
          />
        )
      }
    }
  }
  
  return (
    <svg viewBox="0 0 200 180" className="w-full h-full">
      {dots}
    </svg>
  )
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <AnimatedSection animation="fadeInUp">
          <div className="flex items-center justify-between mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-foreground">
              The internet has spoken
            </h2>
            <div className="flex gap-2">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 md:w-12 md:h-12 border-2 border-foreground/20 rounded-full flex items-center justify-center transition-all duration-300 hover:border-foreground/40 hover:scale-110 hover:-translate-x-1 active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 md:w-12 md:h-12 border-2 border-foreground/20 rounded-full flex items-center justify-center transition-all duration-300 hover:border-foreground/40 hover:scale-110 hover:translate-x-1 active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </AnimatedSection>

        {/* Testimonial Card */}
        <AnimatedSection animation="scaleIn" delay={150}>
          <div className="relative overflow-hidden rounded-[32px]">
            <div 
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="rounded-[32px] overflow-hidden">
                    {/* Top Half - Gradient with Halftone Portrait */}
                    <div className="relative h-48 md:h-64 bg-gradient-to-br from-[#f5c5a3] via-[#e8b89a] to-[#deb896]">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 md:w-40 md:h-40">
                          <HalftonePortrait seed={index + 1} />
                        </div>
                      </div>
                    </div>

                    {/* Bottom Half - White with Quote */}
                    <div className="bg-card p-6 md:p-10">
                      <blockquote className="text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed mb-6">
                        {`"${testimonial.quote}"`}
                      </blockquote>
                      <div className="text-sm md:text-base">
                        <span className="font-semibold text-foreground uppercase tracking-wide">
                          {testimonial.name}
                        </span>
                        <span className="text-muted-foreground">, {testimonial.title}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
