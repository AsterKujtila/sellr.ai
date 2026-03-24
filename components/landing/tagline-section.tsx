"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

export function TaglineSection() {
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
    <section ref={ref} id="tagline" className="bg-[#f0ede8] py-[120px] px-5 md:px-10 text-center">
      <h2
        className={`font-fraunces font-light text-[clamp(32px,5vw,60px)] tracking-[-0.03em] leading-[1.15] mb-5 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <span className="text-[#2a1a14]">&ldquo;Sales talk.</span>
        <span className="text-[#c4724a]"> SELLR</span>
        <span className="text-[#8a7a74]"> talks back.&rdquo;</span>
      </h2>
      <p
        className={`font-figtree font-light text-[17px] text-[#5a3a2e] max-w-[460px] mx-auto mb-9 transition-all duration-700 delay-100 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        Not just an AI. A partner that actually understands your store, your goals, and how to get you there.
      </p>
      <Link
        href="#demo"
        className={`btn-outline-brown transition-all duration-700 delay-200 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        Try it out &rarr;
      </Link>
    </section>
  )
}
