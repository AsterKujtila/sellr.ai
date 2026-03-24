"use client"

import { AnimatedSection } from "./animated-section"

export function TypographySection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-5xl mx-auto text-center">
        <AnimatedSection animation="fadeInUp">
          <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-foreground leading-tight text-balance">
            {"Let SELLR's AI conquer your dead offers."}
          </h2>
        </AnimatedSection>
      </div>
    </section>
  )
}
