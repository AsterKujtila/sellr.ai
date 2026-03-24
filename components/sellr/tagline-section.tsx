"use client"

import { AnimatedSection } from "./animated-section"

export function TaglineSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight mb-6">
            <span className="text-foreground">Sales talk.</span>{" "}
            <span className="text-primary font-medium">SELLR</span>{" "}
            <span className="text-foreground/50">talks back.</span>
          </h2>
        </AnimatedSection>

        {/* Subtext */}
        <AnimatedSection animation="fadeInUp" delay={150}>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            It analyzes your store, calls out weak offers, and makes you better at selling.
          </p>
        </AnimatedSection>

        {/* CTA Button */}
        <AnimatedSection animation="fadeInUp" delay={300}>
          <button className="px-8 py-4 bg-muted text-foreground rounded-full text-lg font-semibold transition-all duration-400 hover:bg-muted/80 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:scale-95 shadow-sm relative overflow-hidden group">
            <span className="relative z-10">Try it out</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
        </AnimatedSection>
      </div>
    </section>
  )
}
