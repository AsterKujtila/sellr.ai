"use client"

import { AnimatedSection } from "./animated-section"

export function AutopilotSection() {
  return (
    <section className="px-4 md:px-6 py-8">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection animation="scaleIn">
          <div className="relative rounded-[32px] overflow-hidden min-h-[500px] md:min-h-[600px] group">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a5f] via-[#2d4a6f] to-[#87ceeb] animate-gradient" />
            
            {/* Abstract SVG Shapes - Automation Theme */}
            <svg 
              className="absolute inset-0 w-full h-full opacity-30"
              viewBox="0 0 800 600"
              preserveAspectRatio="xMidYMid slice"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Circles representing automation/flow */}
              <circle cx="700" cy="100" r="80" stroke="white" strokeWidth="2" fill="none" strokeOpacity="0.3" />
              <circle cx="700" cy="100" r="120" stroke="white" strokeWidth="1" fill="none" strokeOpacity="0.2" />
              <circle cx="700" cy="100" r="160" stroke="white" strokeWidth="1" fill="none" strokeOpacity="0.1" />
              
              <circle cx="100" cy="500" r="60" stroke="white" strokeWidth="2" fill="none" strokeOpacity="0.3" />
              <circle cx="100" cy="500" r="100" stroke="white" strokeWidth="1" fill="none" strokeOpacity="0.2" />
              
              {/* Connection lines */}
              <path 
                d="M150 450 Q 400 300 650 150" 
                stroke="white" 
                strokeWidth="2" 
                fill="none" 
                strokeOpacity="0.2"
                strokeDasharray="10 5"
              />
              
              {/* Floating geometric shapes */}
              <rect x="300" y="200" width="40" height="40" rx="8" stroke="white" strokeWidth="2" fill="none" strokeOpacity="0.3" transform="rotate(15 320 220)" />
              <rect x="500" y="350" width="30" height="30" rx="6" stroke="white" strokeWidth="2" fill="none" strokeOpacity="0.25" transform="rotate(-10 515 365)" />
              
              {/* Dots grid pattern */}
              {[...Array(12)].map((_, i) => (
                <circle 
                  key={i}
                  cx={200 + (i % 4) * 100}
                  cy={250 + Math.floor(i / 4) * 80}
                  r="4"
                  fill="white"
                  fillOpacity="0.2"
                />
              ))}
            </svg>

            {/* Content */}
            <div className="relative z-10 h-full min-h-[500px] md:min-h-[600px] flex flex-col justify-end p-6 md:p-10 lg:p-12">
              {/* Label */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-white rounded-sm animate-pulse" />
                <span className="text-xs tracking-[0.2em] text-white/90 uppercase font-medium">
                  Introducing SELLR Autopilot
                </span>
              </div>

              {/* Heading */}
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-light text-white leading-tight max-w-lg mb-6">
                Automate your sales growth with Autopilot.
              </h3>

              {/* Button */}
              <div>
                <button className="px-8 py-3 border-2 border-white text-white rounded-full text-base font-medium transition-all duration-400 hover:bg-white hover:text-[#2d3a45] hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:scale-95 relative overflow-hidden group/btn">
                  <span className="relative z-10">Learn more</span>
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
