"use client"

import { AnimatedSection } from "./animated-section"

export function PersonalizedCardSection() {
  return (
    <section className="px-4 md:px-6 py-8">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection animation="scaleIn">
          <div className="relative rounded-[32px] overflow-hidden group">
            {/* Gradient Background - Dark forest green to olive */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a2e1a] via-[#2a3e2a] to-[#3a4e3a] transition-all duration-700 group-hover:scale-105" />
            
            {/* Content */}
            <div className="relative z-10 p-6 md:p-10 lg:p-12">
              {/* Chat Bubble */}
              <div className="bg-white rounded-3xl px-5 py-4 max-w-md mb-6 shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                <p className="text-[#2a1a14] text-sm md:text-base leading-relaxed">
                  {"I'm learning about your store. Like the 3 products you haven't promoted in 60 days. Want me to fix that?"}
                </p>
              </div>

              {/* Audio Button */}
              <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-8 transition-all duration-300 hover:bg-white/30 hover:scale-110 active:scale-95">
                <div className="flex items-center gap-0.5">
                  {[2, 4, 6, 4, 2].map((h, i) => (
                    <div 
                      key={i} 
                      className="w-1 bg-white rounded-full animate-pulse"
                      style={{ height: `${h * 2}px`, animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              </button>

              {/* Heading */}
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                More personalized than most tools.
              </h3>

              {/* Subtext */}
              <p className="text-lg md:text-xl text-white/80 max-w-lg leading-relaxed">
                SELLR always learns about your store, so every suggestion feels personal (with real personality).
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
