"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-svh bg-[#2d3a45] relative overflow-hidden flex flex-col items-center justify-center text-center px-6 py-[120px] md:py-20"
    >
      {/* Orbs */}
      <div className="absolute top-[-100px] right-[-150px] w-[600px] h-[600px] rounded-full bg-[radial-gradient(ellipse,rgba(196,114,74,0.12),transparent_70%)] animate-mesh-drift pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-150px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(240,237,232,0.06),transparent_70%)] animate-mesh-drift pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "26s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[radial-gradient(ellipse,rgba(42,26,20,0.15),transparent_70%)] animate-mesh-drift pointer-events-none" style={{ animationDuration: "16s", animationDelay: "-8s" }} />

      {/* Badge */}
      <div className="relative z-10 inline-flex items-center gap-2 bg-[rgba(196,114,74,0.15)] border border-[rgba(196,114,74,0.30)] text-[rgba(240,237,232,0.85)] px-[18px] py-2 rounded-full font-figtree text-sm font-medium mb-10 animate-float-badge">
        <div className="relative w-1.5 h-1.5 rounded-full bg-[#4ade80] flex-shrink-0">
          <div className="absolute inset-[-4px] rounded-full bg-[#4ade80] opacity-0 animate-[dotPing_2s_ease-out_infinite]" />
        </div>
        Now live on Whop
      </div>

      {/* Headline */}
      <h1 className="relative z-10 font-fraunces text-[clamp(56px,10vw,112px)] font-black tracking-[-0.04em] leading-[0.95] mb-7">
        <span className="block overflow-hidden">
          <span
            className={`inline-block text-white transition-all duration-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"
            }`}
            style={{ transitionDelay: "0.1s" }}
          >
            SELLR
          </span>{" "}
          <span
            className={`inline-block text-white transition-all duration-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"
            }`}
            style={{ transitionDelay: "0.2s" }}
          >
            makes
          </span>
        </span>
        <span className="block overflow-hidden">
          <span
            className={`inline-block text-white italic font-light transition-all duration-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"
            }`}
            style={{ transitionDelay: "0.3s" }}
          >
            selling
          </span>
        </span>
        <span className="block overflow-hidden">
          <span
            className={`inline-block text-[#c4724a] transition-all duration-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"
            }`}
            style={{ transitionDelay: "0.4s" }}
          >
            better.
          </span>
        </span>
      </h1>

      {/* Subtitle */}
      <p
        className={`relative z-10 font-figtree font-light text-[clamp(16px,2vw,22px)] text-[rgba(240,237,232,0.65)] max-w-[520px] mx-auto mb-11 transition-opacity duration-600 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "0.7s" }}
      >
        The AI sales coach built exclusively for Whop sellers. More revenue, better offers, smarter decisions — all in one place.
      </p>

      {/* CTAs */}
      <div
        className={`relative z-10 flex gap-3 justify-center flex-wrap transition-opacity duration-600 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "0.9s" }}
      >
        <Link
          href="#waitlist"
          className="btn-terra px-8 py-4 text-base"
        >
          Start selling smarter &rarr;
        </Link>
        <Link href="#demo" className="btn-ghost">
          See how it works
        </Link>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "1.3s" }}
      >
        <span className="font-figtree text-[13px] text-[rgba(240,237,232,0.35)] tracking-[0.1em]">
          Scroll
        </span>
        <div className="grid grid-cols-3 gap-1">
          {[false, true, false, true, false, true, false, true, false].map((active, i) => (
            <div
              key={i}
              className={`w-1 h-1 rounded-full ${
                active ? "bg-[#c4724a] animate-[scrollPulse_1.5s_ease-in-out_infinite]" : "bg-[rgba(196,114,74,0.5)]"
              }`}
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
