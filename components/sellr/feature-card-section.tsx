"use client"

import { AnimatedSection } from "./animated-section"

export function FeatureCardSection() {
  return (
    <section className="px-4 md:px-6 pb-8">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection animation="scaleIn">
          <div className="relative rounded-[32px] overflow-hidden group">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#4a6a5a] via-[#3a5a4a] to-[#2a4a3a] transition-all duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 backdrop-blur-sm bg-[#3a5a4a]/20" />
            
            {/* Content */}
            <div className="relative z-10 p-6 md:p-10 lg:p-12">
              {/* Label */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 bg-white rounded-sm animate-pulse" />
                <span className="text-xs tracking-[0.2em] text-white/90 uppercase font-medium">
                  Sell Smarter For Your Whop Store
                </span>
              </div>

              {/* Heading */}
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-light text-white leading-tight max-w-xl mb-8 md:mb-12">
                SELLR gets to know you (and your store).
              </h3>

              {/* Phone Mockup */}
              <div className="flex justify-center md:justify-end">
                <div className="relative w-[240px] md:w-[280px] h-[400px] md:h-[460px] bg-[#2a1a14] rounded-[35px] p-2.5 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-3xl group/phone">
                  {/* Side buttons */}
                  <div className="absolute -left-0.5 top-24 w-1 h-8 bg-[#1a0a04] rounded-l-sm" />
                  <div className="absolute -left-0.5 top-36 w-1 h-12 bg-[#1a0a04] rounded-l-sm" />
                  <div className="absolute -left-0.5 top-52 w-1 h-12 bg-[#1a0a04] rounded-l-sm" />
                  <div className="absolute -right-0.5 top-32 w-1 h-16 bg-[#1a0a04] rounded-r-sm" />
                  
                  <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-gradient-to-br from-[#f5c5a3] via-[#e8b89a] to-[#deb896]">
                    {/* Dynamic Island */}
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#2a1a14] rounded-full" />
                    
                    {/* Screen Content */}
                    <div className="pt-14 px-4">
                      <p className="text-[#2a1a14] text-sm md:text-base leading-relaxed">
                        {"I see you're charging $27/mo with no upsell. You're leaving $800/mo on the table."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
