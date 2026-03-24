"use client"

import { Home, TrendingUp, DollarSign } from "lucide-react"
import { AnimatedSection } from "./animated-section"

export function SmartMindSection() {
  return (
    <section className="px-4 md:px-6 py-8">
      <div className="max-w-5xl mx-auto">
        {/* Dark Phone Card - Burgundy/Maroon */}
        <AnimatedSection animation="scaleIn">
          <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#4a0e0e] via-[#3a0808] to-[#2a0808] p-6 md:p-10 lg:p-12 mb-12 group">
            {/* Phone Mockup */}
            <div className="flex justify-center">
              <div className="relative w-[240px] md:w-[280px] h-[420px] md:h-[480px] bg-[#2a1a14] rounded-[35px] p-2.5 shadow-2xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
                {/* Side buttons */}
                <div className="absolute -left-0.5 top-24 w-1 h-8 bg-[#1a0a04] rounded-l-sm" />
                <div className="absolute -left-0.5 top-36 w-1 h-12 bg-[#1a0a04] rounded-l-sm" />
                <div className="absolute -right-0.5 top-32 w-1 h-16 bg-[#1a0a04] rounded-r-sm" />
                
                <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-gradient-to-br from-[#5a1a1a] via-[#4a0a0a] to-[#3a0808]">
                  {/* Dynamic Island */}
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#2a1a14] rounded-full" />
                  
                  {/* Screen Content */}
                  <div className="pt-20 px-5 h-full flex flex-col">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-auto">
                      We need to talk.
                    </h3>

                    {/* Input Bar */}
                    <div className="mb-4">
                      <div className="bg-white rounded-full px-5 py-3 flex items-center justify-between shadow-sm">
                        <span className="text-[#5a4a44] text-sm">Ask me anything...</span>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((h, i) => (
                            <div 
                              key={i} 
                              className="w-0.5 bg-[#c4724a] rounded-full animate-pulse"
                              style={{ height: `${h * 3}px`, animationDelay: `${i * 0.1}s` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Navigation */}
                    <div className="bg-white/90 backdrop-blur-sm rounded-t-3xl -mx-5 px-4 py-3">
                      <div className="flex items-center justify-around">
                        <div className="flex flex-col items-center gap-1 transition-transform duration-300 hover:scale-105 cursor-pointer">
                          <Home className="w-4 h-4 text-[#5a4a44]" />
                          <span className="text-[9px] text-[#5a4a44]">Offers</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 transition-transform duration-300 hover:scale-105 cursor-pointer">
                          <div className="w-8 h-8 bg-[#2a1a14] rounded-full flex items-center justify-center text-white font-bold text-xs">
                            S
                          </div>
                          <span className="text-[9px] font-semibold text-[#2a1a14]">Ask SELLR</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 transition-transform duration-300 hover:scale-105 cursor-pointer">
                          <TrendingUp className="w-4 h-4 text-[#5a4a44]" />
                          <span className="text-[9px] text-[#5a4a44]">Growth</span>
                        </div>
                        <div className="flex flex-col items-center gap-1 transition-transform duration-300 hover:scale-105 cursor-pointer">
                          <DollarSign className="w-4 h-4 text-[#5a4a44]" />
                          <span className="text-[9px] text-[#5a4a44]">Revenue</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Text Content */}
        <div className="text-center max-w-3xl mx-auto px-4">
          <AnimatedSection animation="fadeInUp">
            <h3 className="text-2xl md:text-4xl lg:text-5xl font-light text-foreground leading-tight mb-4">
              Smart mind, smart mouth.
            </h3>
          </AnimatedSection>
          <AnimatedSection animation="fadeInUp" delay={100}>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              {"SELLR's smart enough to optimize every offer, and sharp enough to destroy your bad selling habits."}
            </p>
          </AnimatedSection>
          <AnimatedSection animation="fadeInUp" delay={200}>
            <button className="px-8 py-4 bg-[#e5e2dd] text-[#2a1a14] rounded-full text-lg font-semibold transition-all duration-400 hover:bg-[#d5d2cd] hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:scale-95 shadow-sm relative overflow-hidden group">
              <span className="relative z-10">Get SELLR</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
