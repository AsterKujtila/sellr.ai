"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

function SellrThinking() {
  return (
    <div className="sellr-thinking">
      <span>sellr</span>
      <div className="st-dots">
        <div className="st-dot" />
        <div className="st-dot" />
        <div className="st-dot" />
      </div>
    </div>
  )
}

export function FeatureCardsSection() {
  return (
    <section id="features" className="md:snap-y md:snap-mandatory md:overflow-y-scroll md:h-screen">
      {/* Card 1 */}
      <FeatureCard1 />
      {/* Card 2 */}
      <FeatureCard2 />
      {/* Card 3 */}
      <FeatureCard3 />
      {/* Card 4 */}
      <FeatureCard4 />
    </section>
  )
}

function FeatureCard1() {
  const { ref, visible } = useReveal()
  
  return (
    <div className="min-h-screen md:h-screen md:snap-start flex items-center justify-center py-20 px-5 md:px-16 relative overflow-hidden bg-gradient-to-br from-[#3a4a3a] to-[#2a3a2a]">
      <div className="max-w-[1100px] w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
        <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-1.5 font-figtree text-[11px] font-semibold tracking-[0.1em] text-white/50 uppercase mb-5">
            <span className="text-white/35 mr-1">■</span>
            Sell Smarter for Your Whop Store
          </div>
          <h2 className="font-fraunces font-light text-[clamp(36px,5vw,56px)] text-white leading-[1.1] tracking-[-0.03em] mb-4">
            Your store.<br />
            <em className="italic opacity-70">Amplified.</em>
          </h2>
          <p className="font-figtree font-light text-base text-white/60 leading-relaxed max-w-[380px] mb-7">
            SELLR analyzes your entire Whop store and gives you a personalized action plan to maximize every dollar.
          </p>
          <Link href="#waitlist" className="btn-outline-white">
            Start free &rarr;
          </Link>
        </div>
        
        <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] rounded-[20px] p-6 border border-white/10">
            <div className="font-figtree text-xs text-white/35 mb-3 tracking-[0.06em] uppercase">
              SELLR Insight
            </div>
            <div className="font-fraunces text-lg text-white mb-3">
              Your checkout page is losing 34% of buyers at step 2.
            </div>
            <div className="font-figtree text-[13px] text-white/50">
              Fix: Add a 3-line trust section with 2 social proof lines + a single strong guarantee.
            </div>
            <div className="mt-4 flex gap-2">
              <div className="bg-[rgba(196,114,74,0.20)] rounded-full px-3 py-1.5 text-[11px] text-[#c4724a] font-figtree">
                High Impact
              </div>
              <div className="bg-white/5 rounded-full px-3 py-1.5 text-[11px] text-white/40 font-figtree">
                +$840/mo est.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureCard2() {
  const { ref, visible } = useReveal()
  
  return (
    <div className="min-h-screen md:h-screen md:snap-start flex items-center justify-center py-20 px-5 md:px-16 relative overflow-hidden bg-gradient-to-br from-[#1a2e1a] to-[#0d1f0d]">
      <div className="max-w-[1100px] w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
        <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="font-fraunces font-light text-[clamp(36px,5vw,56px)] text-white leading-[1.1] tracking-[-0.03em] mb-4">
            More personalized<br />
            <em className="italic opacity-70">than most tools.</em>
          </h2>
          <p className="font-figtree font-light text-base text-white/60 leading-relaxed max-w-[380px]">
            SELLR learns your store, your niche, and your audience — so every suggestion is tailored to exactly where you are.
          </p>
        </div>
        
        <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="bg-white/10 rounded-[20px] px-5 py-5 font-figtree text-base font-light text-white leading-relaxed max-w-[420px] border border-white/10">
            &ldquo;I just launched a new fitness program. Nobody&apos;s buying.&rdquo;
          </div>
          <div className="mt-3 pl-2">
            <SellrThinking />
          </div>
          <div className="mt-3 bg-white/10 rounded-[18px] px-5 py-4 font-figtree text-sm text-white/80 leading-relaxed border border-white/10">
            Your headline is too vague. People don&apos;t buy &ldquo;fitness&rdquo; — they buy the version of themselves 6 weeks from now. Let&apos;s rewrite it.
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureCard3() {
  const { ref, visible } = useReveal()
  
  return (
    <div className="min-h-screen md:h-screen md:snap-start flex items-center justify-center py-20 px-5 md:px-16 relative overflow-hidden bg-gradient-to-br from-[#3a0808] to-[#1a0404]">
      <div className="max-w-[1100px] w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
        <div ref={ref} className={`flex justify-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="w-[180px] h-[320px] bg-[#2a0f0f] rounded-[28px] border-[5px] border-[#1a0808] flex items-center justify-center flex-col shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="font-fraunces text-lg font-bold text-white text-center p-5">
              We need<br />to talk.
            </div>
            <div className="font-figtree text-[11px] text-white/40 px-5 text-center">
              Your offer page conversion rate dropped 12% this week
            </div>
          </div>
        </div>
        
        <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="font-fraunces font-light text-[clamp(36px,5vw,56px)] text-white leading-[1.1] tracking-[-0.03em] mb-4">
            Smart mind,<br />
            <em className="italic opacity-70">smart mouth.</em>
          </h2>
          <p className="font-figtree font-light text-base text-white/60 leading-relaxed max-w-[380px] mb-7">
            SELLR doesn&apos;t wait to be asked. It watches your store and alerts you the moment something needs attention.
          </p>
          <Link href="#waitlist" className="btn-outline-white">
            Get SELLR &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}

function FeatureCard4() {
  const { ref, visible } = useReveal()
  
  return (
    <div className="min-h-screen md:h-screen md:snap-start flex items-center justify-center py-20 px-5 md:px-16 relative overflow-hidden bg-gradient-to-br from-[#0a1628] to-[#1a3a5c]">
      <div className="max-w-[1100px] w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
        <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="font-fraunces font-light text-[clamp(36px,5vw,56px)] text-white leading-[1.1] tracking-[-0.03em] mb-4">
            Let AI do the<br />
            <em className="italic opacity-70">heavy lifting.</em>
          </h2>
          <p className="font-figtree font-light text-base text-white/60 leading-relaxed max-w-[380px]">
            Write offers, A/B test copy, plan launches, analyze stores — SELLR handles all of it so you can focus on selling.
          </p>
        </div>
        
        <div className={`bg-white/5 rounded-[20px] p-8 border border-white/10 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-1.5 font-figtree text-[11px] font-semibold tracking-[0.1em] text-[rgba(100,160,255,0.70)] uppercase mb-5">
            <span className="text-[rgba(100,160,255,0.50)] mr-1">■</span>
            Introducing SELLR Autopilot
          </div>
          <h3 className="font-fraunces font-light text-[32px] text-white mb-3 tracking-[-0.02em]">
            Your store.<br />
            <em className="italic opacity-70">On autopilot.</em>
          </h3>
          <p className="font-figtree text-sm text-white/50 mb-5 leading-relaxed">
            Set goals. SELLR builds the plan, writes the copy, and measures the results.
          </p>
          <Link href="#waitlist" className="btn-outline-white">
            Learn more &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}
