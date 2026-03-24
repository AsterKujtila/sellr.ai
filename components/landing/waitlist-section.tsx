"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"

export function WaitlistSection() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [position, setPosition] = useState(248)
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.12 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !email.includes("@")) return
    setPosition(Math.floor(Math.random() * 50) + 230)
    setSubmitted(true)
  }

  return (
    <section ref={ref} id="waitlist" className="bg-[#f0ede8] py-[120px] px-5 md:px-10 text-center">
      {/* Social Proof */}
      <div className={`flex items-center justify-center gap-2 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="flex">
          {["MK", "JR", "AL", "ST"].map((initials, i) => (
            <div
              key={i}
              className="w-9 h-9 rounded-full border-2 border-[#f0ede8] flex items-center justify-center font-figtree text-[11px] font-bold text-white -ml-2.5 first:ml-0"
              style={{ backgroundColor: ["#5a3a2e", "#5a3a2e", "#c4724a", "#8a7a74"][i] }}
            >
              {initials}
            </div>
          ))}
        </div>
        <span className="font-figtree text-[13px] text-[#5a3a2e]">247 sellers already on the waitlist</span>
      </div>

      {/* Heading */}
      <h2 className={`font-fraunces font-light text-[clamp(44px,7vw,80px)] tracking-[-0.04em] leading-[0.95] mb-12 text-[#2a1a14] transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        Get early access.<br />
        <em className="italic text-[#c4724a]">It&apos;s free.</em>
      </h2>

      {/* Form Card */}
      <div className={`max-w-[480px] mx-auto bg-white rounded-[32px] p-6 md:p-9 shadow-lg transition-all duration-700 delay-100 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-[0.92]"}`}>
        {!submitted ? (
          <>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="Your name"
              autoComplete="name"
              className="w-full bg-[#e8e4de] border-[1.5px] border-[#e0d8d0] rounded-full px-5 py-3.5 mb-3 font-figtree text-[15px] text-[#2a1a14] placeholder:text-[rgba(42,26,20,0.35)] outline-none transition-colors focus:border-[#c4724a]"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="your@email.com"
              autoComplete="email"
              className="w-full bg-[#e8e4de] border-[1.5px] border-[#e0d8d0] rounded-full px-5 py-3.5 mb-3 font-figtree text-[15px] text-[#2a1a14] placeholder:text-[rgba(42,26,20,0.35)] outline-none transition-colors focus:border-[#c4724a]"
            />
            <button
              onClick={handleSubmit}
              className="w-full py-4 rounded-full bg-[#2a1a14] text-white font-figtree font-bold text-base mb-5 relative overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.97] group"
            >
              <span className="relative z-10">Join the waitlist &rarr;</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
            </button>
            <div className="flex justify-center gap-5 flex-wrap">
              {["Free forever", "No credit card", "Cancel anytime"].map((item) => (
                <span key={item} className="font-figtree text-[13px] text-[#8a7a74]">
                  <span className="text-[#c4724a]">✓</span> {item}
                </span>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-[#c4724a] text-white flex items-center justify-center text-[28px] mx-auto mb-5 animate-check-bounce">
              ✓
            </div>
            <div className="font-fraunces font-light text-[28px] text-[#2a1a14] mb-2">
              You&apos;re on the list!
            </div>
            <p className="font-figtree text-[15px] text-[#5a3a2e]">
              You&apos;re <span className="text-[#c4724a] font-semibold">#{position}</span> in line. We&apos;ll reach out as soon as SELLR is ready for you.
            </p>
          </div>
        )}
      </div>

      {/* Whop CTA */}
      <div className={`text-center mt-12 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <p className="font-figtree font-light text-[15px] text-[#8a7a74] mb-5">
          Or get started right now on Whop
        </p>
        <Link href="#" className="btn-terra px-10 py-[18px] text-[17px] font-bold">
          Get SELLR for free now &rarr;
        </Link>
      </div>
    </section>
  )
}
