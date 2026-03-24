"use client"

import { useRef, useEffect, useState } from "react"

const features = [
  {
    gradient: "from-[#1a1a1a] to-[#2a1a10]",
    icon: (
      <svg className="w-9 h-9 opacity-60" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(196,114,74,0.6)" strokeWidth="2" />
        <path d="M12 22 L16 18 L20 20 L24 14" stroke="#c4724a" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
    title: { bold: "Store", light: "Analyzer" },
    body: "Deep AI analysis of your entire Whop store. Score, insights, and a prioritized action plan.",
  },
  {
    gradient: "from-[#0a1628] to-[#1a2a3a]",
    icon: (
      <svg className="w-9 h-9 opacity-60" viewBox="0 0 36 36">
        <rect x="4" y="10" width="28" height="20" rx="4" fill="none" stroke="rgba(100,160,255,0.6)" strokeWidth="2" />
        <path d="M4 16h28" stroke="rgba(100,160,255,0.6)" strokeWidth="1.5" />
        <circle cx="11" cy="13" r="2" fill="rgba(100,160,255,0.6)" />
      </svg>
    ),
    title: { bold: "Offer", light: "Builder" },
    body: "AI writes high-converting offer copy — headlines, bullets, CTAs, pricing — in seconds.",
  },
  {
    gradient: "from-[#1a0a1a] to-[#2a1028]",
    icon: (
      <svg className="w-9 h-9 opacity-60" viewBox="0 0 36 36">
        <path d="M6 18 Q11 8,18 18 Q25 28,30 18" stroke="rgba(200,100,255,0.6)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="6" cy="18" r="3" fill="rgba(200,100,255,0.6)" />
        <circle cx="30" cy="18" r="3" fill="rgba(200,100,255,0.6)" />
      </svg>
    ),
    title: { bold: "A/B", light: "Tester" },
    body: "Test two versions of any copy. AI picks the winner and explains why, with confidence scores.",
  },
  {
    gradient: "from-[#0a1a0a] to-[#0d1f0d]",
    icon: (
      <svg className="w-9 h-9 opacity-60" viewBox="0 0 36 36">
        <rect x="6" y="6" width="24" height="24" rx="4" fill="none" stroke="rgba(100,220,130,0.6)" strokeWidth="2" />
        <path d="M12 20 L16 16 L20 19 L24 12" stroke="rgba(100,220,130,0.6)" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
    title: { bold: "Launch", light: "Builder" },
    body: "Full multi-channel launch plans with day-by-day tasks and email sequences.",
  },
  {
    gradient: "from-[#1a100a] to-[#2a180a]",
    icon: (
      <svg className="w-9 h-9 opacity-60" viewBox="0 0 36 36">
        <circle cx="18" cy="14" r="6" fill="none" stroke="rgba(255,200,100,0.6)" strokeWidth="2" />
        <path d="M8 28 Q8 22,18 22 Q28 22,28 28" stroke="rgba(255,200,100,0.6)" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    ),
    title: { bold: "AI", light: "Coach" },
    body: "24/7 sales coaching that knows your store. Ask anything, get answers that actually apply to you.",
  },
]

export function FeaturesScrollSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        track.scrollLeft += e.deltaY * 0.7
      }
    }

    track.addEventListener("wheel", handleWheel, { passive: false })
    return () => track.removeEventListener("wheel", handleWheel)
  }, [])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.pageX - (trackRef.current?.offsetLeft || 0))
    setScrollLeft(trackRef.current?.scrollLeft || 0)
  }

  const handleMouseLeave = () => setIsDragging(false)
  const handleMouseUp = () => setIsDragging(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return
    e.preventDefault()
    const x = e.pageX - trackRef.current.offsetLeft
    trackRef.current.scrollLeft = scrollLeft - (x - startX) * 1.2
  }

  return (
    <section id="feat-scroll" className="py-20 bg-[#e8e4de]">
      <div className="text-center mb-8 font-figtree text-[11px] font-semibold tracking-[0.12em] text-[#5a3a2e] uppercase">
        <span className="text-[#c4724a]">■</span> SELLR&apos;s Features
      </div>

      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto scroll-snap-x scroll-snap-mandatory px-5 md:px-10 pb-5 cursor-grab active:cursor-grabbing hide-scrollbar"
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {features.map((feat, i) => (
          <div
            key={i}
            className={`min-w-[320px] h-[400px] scroll-snap-start rounded-[20px] p-7 flex flex-col flex-shrink-0 relative overflow-hidden bg-gradient-to-br ${feat.gradient}`}
          >
            <div className="mb-auto">{feat.icon}</div>
            <div className="font-fraunces text-[22px] text-white mb-2 leading-[1.2]">
              <strong className="font-bold">{feat.title.bold}</strong>
              <span className="font-light opacity-65 block">{feat.title.light}</span>
            </div>
            <p className="font-figtree font-light text-[13px] text-white/45 leading-relaxed">
              {feat.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
