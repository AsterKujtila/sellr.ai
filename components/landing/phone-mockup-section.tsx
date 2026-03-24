"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

export function PhoneMockupSection() {
  const ref = useRef<HTMLElement>(null)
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

  return (
    <section
      ref={ref}
      id="phone-section"
      className="bg-[radial-gradient(ellipse_at_30%_50%,#b8d4c8,#8fb8a8,#6a9990)] py-[100px] px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center relative overflow-hidden"
    >
      {/* Phone */}
      <div className="flex justify-center order-first md:order-none">
        <div className="w-[280px] flex-shrink-0 bg-[#1a1a2e] rounded-[44px] border-8 border-[#1a1a2e] shadow-[0_40px_80px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)] relative overflow-hidden aspect-[9/19.5]">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-1.5 bg-[#1a1a2e] rounded-b-lg z-10" />
          
          {/* Side buttons */}
          <div className="absolute right-[-3px] top-[120px] w-[3px] h-7 bg-[#111827] rounded-r-sm" />
          <div className="absolute right-[-3px] top-[158px] w-[3px] h-7 bg-[#111827] rounded-r-sm" />
          <div className="absolute right-[-3px] top-[190px] w-[3px] h-7 bg-[#111827] rounded-r-sm" />

          {/* Screen */}
          <div className="w-full h-full bg-gradient-to-br from-[#f5d5c5] to-[#e8b89a] rounded-[36px] flex flex-col overflow-hidden">
            <div className="px-5 pt-9 pb-4 font-fraunces font-bold text-[28px] text-[#2a1a14]">
              Hey you <span role="img" aria-label="wave">👋</span>
            </div>
            
            <div className="mx-4 mb-3 bg-white rounded-full px-4 py-2.5 self-end shadow-[0_2px_8px_rgba(42,26,20,0.10)]">
              <span className="font-figtree text-[13px] text-[#2a1a14]">
                My store is doing nothing <span role="img" aria-label="package">📦🔥</span>
              </span>
            </div>
            
            <div className="mx-5 mb-3 font-figtree text-[13px] font-light text-[#3a2a24] leading-relaxed">
              You say this every Monday <span role="img" aria-label="smile">🙂</span> It&apos;s time to fix this. I&apos;ll create a plan.
            </div>
            
            <div className="mt-auto bg-white rounded-t-[20px] p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
              <div className="flex items-center gap-2.5 bg-[#e8e4de] rounded-full px-4 py-2.5">
                <span className="font-figtree text-xs text-[rgba(42,26,20,0.40)]">
                  Ask me anything...
                </span>
                <svg className="ml-auto opacity-40" width="24" height="16" viewBox="0 0 24 16">
                  <path d="M0 8 Q3 2,6 8 Q9 14,12 8 Q15 2,18 8 Q21 14,24 8" fill="none" stroke="#c4724a" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              
              <div className="grid grid-cols-4 gap-1 mt-3">
                {[
                  { icon: "🏷", label: "Offers", active: true },
                  { icon: "💬", label: "Ask", active: false },
                  { icon: "📈", label: "Growth", active: false },
                  { icon: "💰", label: "Revenue", active: false },
                ].map((tab) => (
                  <div
                    key={tab.label}
                    className={`flex flex-col items-center gap-1 p-1.5 rounded-xl cursor-pointer ${
                      tab.active ? "text-[#c4724a]" : "text-[rgba(42,26,20,0.45)]"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
                      tab.active ? "bg-[#f5e8e0]" : "bg-[#e8e4de]"
                    }`}>
                      {tab.icon}
                    </div>
                    <span className="font-figtree text-[9px]">{tab.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Text */}
      <div className={`text-[#2a1a14] text-center md:text-left transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="inline-flex items-center gap-1.5 font-figtree text-[11px] font-semibold tracking-[0.1em] text-[#5a3a2e] uppercase mb-5">
          <span className="text-[#c4724a] mr-1">■</span>
          Sell smarter for your Whop store
        </div>
        <h2 className="font-fraunces font-light text-[clamp(32px,5vw,52px)] leading-[1.1] tracking-[-0.02em] mb-5">
          Sales talk.<br />
          <em className="italic text-[#c4724a]">SELLR talks back.</em>
        </h2>
        <p className="font-figtree font-light text-base text-[#5a3a2e] leading-relaxed max-w-[400px] mx-auto md:mx-0 mb-7">
          Your personal AI that knows your store, your audience, and exactly what it takes to turn browsers into buyers.
        </p>
        <Link href="#demo" className="btn-outline-brown">
          Try it out &rarr;
        </Link>
      </div>
    </section>
  )
}
