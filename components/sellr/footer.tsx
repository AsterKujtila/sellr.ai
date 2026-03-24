"use client"

import { AnimatedSection } from "./animated-section"

export function Footer() {
  return (
    <footer className="bg-[#1a0a08] text-white">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        {/* Logo */}
        <AnimatedSection animation="fadeInUp">
          <div className="mb-8">
            <div className="inline-block bg-[#2a1a14] px-4 py-2 rounded-full transition-all duration-300 hover:bg-[#3a2a24] hover:scale-105 cursor-pointer">
              <span className="font-bold text-sm tracking-wide text-white">sellr</span>
            </div>
          </div>
        </AnimatedSection>

        {/* Large Text */}
        <AnimatedSection animation="fadeInUp" delay={100}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white/90 mb-12 max-w-lg">
            SELLR makes selling better.
          </h2>
        </AnimatedSection>

        {/* Footer Links */}
        <AnimatedSection animation="fadeInUp" delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-12">
            {/* Column 1 */}
            <div>
              <h4 className="text-xs tracking-[0.15em] text-white/50 uppercase mb-4 font-medium">
                Work At SELLR
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                    Company
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="text-xs tracking-[0.15em] text-white/50 uppercase mb-4 font-medium">
                Information
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="#faq" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                    Policies
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="text-xs tracking-[0.15em] text-white/50 uppercase mb-4 font-medium">
                Contact
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:hello@sellr.ai" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-1 inline-block">
                    hello@sellr.ai
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </AnimatedSection>

        {/* Bottom Bar */}
        <AnimatedSection animation="fadeIn" delay={300}>
          <div className="pt-8 border-t border-white/10">
            <p className="text-sm text-white/40">
              SELLR.ai is an AI tool for Whop sellers and is not affiliated with Whop Inc.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  )
}
