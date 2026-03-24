"use client"

import { useEffect, useState } from "react"

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 bg-secondary">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/90 to-secondary" />
        <div className="absolute inset-0 opacity-30">
          <div 
            className={`absolute top-1/4 left-1/4 w-96 h-96 bg-muted-foreground/20 rounded-full blur-[100px] transition-all duration-[2000ms] ${
              isLoaded ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`} 
          />
          <div 
            className={`absolute bottom-1/4 right-1/4 w-80 h-80 bg-muted-foreground/15 rounded-full blur-[120px] transition-all duration-[2500ms] delay-300 ${
              isLoaded ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`} 
          />
          <div 
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-muted-foreground/10 rounded-full blur-[150px] transition-all duration-[3000ms] delay-500 ${
              isLoaded ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`} 
          />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 
          className={`text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-secondary-foreground leading-tight tracking-tight text-balance transition-all duration-1000 ease-out ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          SELLR makes selling better.
        </h1>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3 text-secondary-foreground/70 transition-all duration-1000 delay-700 ease-out ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <span className="text-sm tracking-widest uppercase">Scroll</span>
        <div className="flex flex-col items-center gap-0.5 animate-bounce">
          <div className="w-1 h-1 bg-secondary-foreground/50 rounded-full" />
          <div className="w-1 h-1 bg-secondary-foreground/50 rounded-full" />
          <div className="w-1 h-1 bg-secondary-foreground/50 rounded-full" />
          <div className="w-2 h-2 bg-secondary-foreground/50 rounded-full" />
          <div className="w-1 h-1 bg-secondary-foreground/50 rounded-full" />
          <div className="w-1 h-1 bg-secondary-foreground/50 rounded-full" />
          <div className="w-1 h-1 bg-secondary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
