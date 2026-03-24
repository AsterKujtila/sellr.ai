"use client"

import { AnimatedSection } from "./animated-section"

// SVG Icons for features
function ClockIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10">
      <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M20 10 L20 20 L28 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10">
      <path d="M20 4 L22 16 L34 14 L24 20 L32 30 L20 24 L8 30 L16 20 L6 14 L18 16 Z" fill="currentColor" />
    </svg>
  )
}

function PenIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10">
      <path d="M8 32 L12 28 L28 12 L32 16 L16 32 Z" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M28 12 L32 8 L36 12 L32 16" stroke="currentColor" strokeWidth="2" fill="none" />
      <line x1="4" y1="36" x2="16" y2="36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10">
      <rect x="6" y="24" width="6" height="12" fill="currentColor" rx="1" />
      <rect x="17" y="16" width="6" height="20" fill="currentColor" rx="1" />
      <rect x="28" y="8" width="6" height="28" fill="currentColor" rx="1" />
    </svg>
  )
}

function TagIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10">
      <path d="M8 8 L22 8 L34 20 L20 34 L8 22 Z" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="14" cy="14" r="3" fill="currentColor" />
    </svg>
  )
}

const features = [
  {
    title: "24/7, 365.",
    description: "Talk to SELLR anytime. Never on hold, never on read.",
    icon: ClockIcon,
    gradient: "from-[#2d3a45] to-[#4a5a65]",
  },
  {
    title: "Offer Generator.",
    description: "Get 5 high-converting offer angles in seconds.",
    icon: SparkleIcon,
    gradient: "from-[#c4724a] to-[#d4825a]",
  },
  {
    title: "Sales Copy AI.",
    description: "Landing pages, DMs, emails — written and ready.",
    icon: PenIcon,
    gradient: "from-[#1a5c3a] to-[#2a7c5a]",
  },
  {
    title: "Growth Planner.",
    description: "Weekly action plan to grow your Whop community.",
    icon: ChartIcon,
    gradient: "from-[#5a3a6a] to-[#7a5a8a]",
  },
  {
    title: "Pricing Strategist.",
    description: "Find the perfect price point and tier structure.",
    icon: TagIcon,
    gradient: "from-[#6a4a3a] to-[#8a6a5a]",
  },
]

export function FeaturesScrollSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <AnimatedSection animation="fadeInLeft">
          <div className="flex items-center gap-2 mb-8 px-4 md:px-6">
            <div className="w-2 h-2 bg-foreground rounded-sm" />
            <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-medium">
              {"SELLR's Features"}
            </span>
          </div>
        </AnimatedSection>

        {/* Horizontal Scroll */}
        <div className="overflow-x-auto hide-scrollbar pb-4">
          <div className="flex gap-4 px-4 md:px-6" style={{ width: "max-content" }}>
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div 
                  key={index}
                  className={`relative w-[280px] md:w-[340px] h-[380px] md:h-[440px] rounded-[24px] overflow-hidden flex-shrink-0 group cursor-pointer bg-gradient-to-br ${feature.gradient}`}
                  style={{ 
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`,
                    opacity: 0
                  }}
                >
                  {/* Decorative dots */}
                  <div className="absolute top-6 right-6 grid grid-cols-3 gap-1 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-white/30 rounded-full" />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col p-6">
                    {/* Icon */}
                    <div className="text-white/80 mb-auto transition-transform duration-300 group-hover:scale-110">
                      <IconComponent />
                    </div>

                    {/* Text */}
                    <div className="transition-transform duration-500 group-hover:-translate-y-2">
                      <h4 className="text-xl md:text-2xl font-bold text-white mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-sm md:text-base text-white/80 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
