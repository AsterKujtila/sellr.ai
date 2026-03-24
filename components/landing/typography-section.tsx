"use client"

import { useEffect, useRef, useState } from "react"

export function TypographySection() {
  const ref = useRef<HTMLElement>(null)
  const [litWords, setLitWords] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const words = ["Let", "SELLR's", "AI", "conquer", "your", "dead", "offers."]
          words.forEach((_, i) => {
            setTimeout(() => {
              setLitWords((prev) => [...prev, i])
            }, i * 120)
          })
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const words = ["Let", "SELLR's", "AI", "conquer", "your", "dead", "offers."]

  return (
    <section ref={ref} className="bg-[#f0ede8] py-[140px] px-5 md:px-10 text-center">
      <p className="font-fraunces font-light text-[clamp(36px,7vw,88px)] tracking-[-0.04em] leading-[1.05] max-w-[900px] mx-auto">
        {words.map((word, i) => (
          <span
            key={i}
            className={`inline-block mx-1 md:mx-1.5 transition-colors duration-400 ${
              litWords.includes(i) ? "text-[#c4724a]" : "text-[#8a7a74]"
            }`}
          >
            {word}
          </span>
        ))}
      </p>
    </section>
  )
}
