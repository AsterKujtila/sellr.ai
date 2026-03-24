import { Navigation } from "@/components/landing/navigation"
import { HeroSection } from "@/components/landing/hero-section"
import { PhoneMockupSection } from "@/components/landing/phone-mockup-section"
import { TaglineSection } from "@/components/landing/tagline-section"
import { FeatureCardsSection } from "@/components/landing/feature-cards-section"
import { TypographySection } from "@/components/landing/typography-section"
import { RevenuePulseSection } from "@/components/landing/revenue-pulse-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { FeaturesScrollSection } from "@/components/landing/features-scroll-section"
import { DemoSection } from "@/components/landing/demo-section"
import { WaitlistSection } from "@/components/landing/waitlist-section"
import { FAQSection } from "@/components/landing/faq-section"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <main className="min-h-screen grain-overlay">
      <Navigation />
      <HeroSection />
      <PhoneMockupSection />
      <TaglineSection />
      <FeatureCardsSection />
      <TypographySection />
      <RevenuePulseSection />
      <TestimonialsSection />
      <FeaturesScrollSection />
      <DemoSection />
      <WaitlistSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
