"use client"

import { AnimatedSection } from "./animated-section"

export function PhotoTextSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* SVG Background Illustration */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#c4724a]/20 via-[#d4a882]/30 to-[#2a1a14]/10">
        {/* Abstract E-commerce Scene SVG */}
        <svg 
          className="absolute inset-0 w-full h-full" 
          viewBox="0 0 800 600" 
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background shapes */}
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c4724a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2a1a14" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="grad2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f5c5a3" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#c4724a" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          
          {/* Large abstract shapes */}
          <circle cx="650" cy="150" r="200" fill="url(#grad1)" />
          <circle cx="100" cy="450" r="150" fill="url(#grad2)" />
          
          {/* Store/Chart icon - simplified geometric */}
          <g transform="translate(300, 200)">
            {/* Store building */}
            <rect x="0" y="50" width="200" height="150" rx="8" fill="#2a1a14" fillOpacity="0.15" />
            <rect x="0" y="30" width="200" height="30" rx="4" fill="#c4724a" fillOpacity="0.3" />
            {/* Windows */}
            <rect x="20" y="80" width="50" height="60" rx="4" fill="#f0ede8" fillOpacity="0.5" />
            <rect x="130" y="80" width="50" height="60" rx="4" fill="#f0ede8" fillOpacity="0.5" />
            {/* Door */}
            <rect x="85" y="120" width="30" height="80" rx="4" fill="#c4724a" fillOpacity="0.4" />
          </g>
          
          {/* Upward arrow chart */}
          <g transform="translate(500, 300)">
            <path 
              d="M0 100 L40 80 L80 60 L120 30 L160 10" 
              stroke="#c4724a" 
              strokeWidth="4" 
              fill="none" 
              strokeLinecap="round"
              strokeOpacity="0.6"
            />
            <circle cx="160" cy="10" r="8" fill="#c4724a" fillOpacity="0.8" />
            {/* Arrow head */}
            <path d="M150 0 L160 10 L150 20" stroke="#c4724a" strokeWidth="3" fill="none" strokeLinecap="round" strokeOpacity="0.8" />
          </g>
          
          {/* Floating dots decoration */}
          {[...Array(20)].map((_, i) => (
            <circle 
              key={i}
              cx={100 + (i * 35) % 600}
              cy={100 + (i * 47) % 400}
              r={3 + (i % 3)}
              fill="#c4724a"
              fillOpacity={0.1 + (i % 5) * 0.05}
            />
          ))}
        </svg>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a1a14]/80 via-[#2a1a14]/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full min-h-[500px] md:min-h-[600px] flex flex-col justify-end p-6 md:p-12 lg:p-16">
        <div className="max-w-xl">
          <AnimatedSection animation="fadeInLeft">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Get your sales off your mind.
            </h3>
          </AnimatedSection>
          <AnimatedSection animation="fadeInLeft" delay={150}>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed">
              SELLR tracks your offers, helps you set and hit goals, and adapts as your store grows. No more guessing.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
