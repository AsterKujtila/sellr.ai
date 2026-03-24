"use client"

import { useEffect, useState, useRef } from "react"
import { Home, TrendingUp, DollarSign } from "lucide-react"
import { AnimatedSection } from "./animated-section"

export function PhoneMockupSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollY, setScrollY] = useState(0)

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const scrollProgress = -rect.top / window.innerHeight
        setScrollY(scrollProgress * 50)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="relative py-20 md:py-32 overflow-hidden">
      {/* Blurred Teal/Green CSS Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a6a5a] via-[#3a7a6a] to-[#4a8a7a]" />
        <div className="absolute inset-0 backdrop-blur-sm bg-[#3a7a6a]/30" />
      </div>

      {/* Phone Mockup with Parallax */}
      <div 
        className="relative z-10 flex justify-center px-6"
        style={{ transform: `translateY(${scrollY}px)` }}
      >
        <AnimatedSection animation="fadeInUp">
          <div className="animate-float">
            {/* CSS iPhone Frame */}
            <div className="relative w-[280px] md:w-[320px] h-[580px] md:h-[660px] bg-[#2a1a14] rounded-[45px] p-3 shadow-2xl transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
              {/* Side buttons */}
              <div className="absolute -left-0.5 top-28 w-1 h-8 bg-[#1a0a04] rounded-l-sm" />
              <div className="absolute -left-0.5 top-40 w-1 h-14 bg-[#1a0a04] rounded-l-sm" />
              <div className="absolute -left-0.5 top-58 w-1 h-14 bg-[#1a0a04] rounded-l-sm" />
              <div className="absolute -right-0.5 top-36 w-1 h-20 bg-[#1a0a04] rounded-r-sm" />
              
              {/* Phone Inner Frame */}
              <div className="relative w-full h-full rounded-[35px] overflow-hidden">
                {/* Phone Screen Content - Warm Peach Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#f5c5a3] via-[#e8b89a] to-[#deb896]">
                  {/* Dynamic Island */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#2a1a14] rounded-full" />
                  
                  {/* Screen Content */}
                  <div className="pt-16 px-5 h-full flex flex-col">
                    {/* Greeting */}
                    <h2 className="text-3xl md:text-4xl font-bold text-[#2a1a14] mb-6">
                      Hey you
                    </h2>

                    {/* Chat Bubble - User */}
                    <div className="bg-white rounded-2xl px-4 py-3 mb-4 max-w-[90%] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                      <p className="text-[#2a1a14] text-sm md:text-base">
                        {"My store is doing nothing"}
                      </p>
                    </div>

                    {/* AI Response */}
                    <div className="mb-auto">
                      <p className="text-[#2a1a14]/90 text-sm md:text-base leading-relaxed">
                        {"You say this every Monday. It's time to fix this. I'll create a plan."}
                      </p>
                    </div>

                    {/* Input Bar */}
                    <div className="mb-4">
                      <div className="bg-white rounded-full px-5 py-3 flex items-center justify-between shadow-sm">
                        <span className="text-[#5a4a44] text-sm">Ask me anything...</span>
                        {/* Waveform Icon */}
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((h, i) => (
                            <div 
                              key={i} 
                              className="w-0.5 bg-[#c4724a] rounded-full animate-pulse"
                              style={{ 
                                height: `${h * 4}px`,
                                animationDelay: `${i * 0.1}s`
                              }} 
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Navigation - 4 tabs */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-t-3xl -mx-5 px-5 py-4">
                      <div className="flex items-center justify-around">
                        <NavItem icon={<Home className="w-5 h-5" />} label="Offers" />
                        <NavItem 
                          icon={
                            <div className="w-10 h-10 bg-[#2a1a14] rounded-full flex items-center justify-center text-white font-bold text-sm">
                              S
                            </div>
                          } 
                          label="Ask SELLR" 
                          isCenter 
                        />
                        <NavItem icon={<TrendingUp className="w-5 h-5" />} label="Growth" />
                        <NavItem icon={<DollarSign className="w-5 h-5" />} label="Revenue" />
                      </div>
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

function NavItem({ 
  icon, 
  label, 
  isCenter = false 
}: { 
  icon: React.ReactNode
  label: string
  isCenter?: boolean 
}) {
  return (
    <div className="flex flex-col items-center gap-1 transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className={isCenter ? "" : "text-[#5a4a44]"}>
        {icon}
      </div>
      <span className={`text-[10px] ${isCenter ? "font-semibold text-[#2a1a14]" : "text-[#5a4a44]"}`}>
        {label}
      </span>
    </div>
  )
}
