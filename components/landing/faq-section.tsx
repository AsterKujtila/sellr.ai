"use client"

import { useState, useRef, useEffect } from "react"

const faqs = [
  {
    q: "What can SELLR actually do for my store?",
    a: "SELLR is a full AI sales coach trained specifically for Whop sellers. It can analyze your store and give you a conversion score, write high-performing offer copy, A/B test your headlines, build multi-channel launch plans, and coach you through any sales challenge — all in real time.",
  },
  {
    q: "Is SELLR free to use?",
    a: "You start with 20 free credits — no credit card required. Each AI action uses 1-3 credits depending on complexity. You can purchase additional credit packs anytime from inside the app.",
  },
  {
    q: "How does SELLR learn about my store?",
    a: "When you sign up, you tell SELLR what you sell, who your audience is, and your store URL. Every response is personalized to your specific context — not generic advice that could apply to anyone.",
  },
  {
    q: "What kind of support do you offer?",
    a: "We have a live support chat inside the app, a growing knowledge base, and a private community of Whop sellers using SELLR. Most questions get answered within a few hours.",
  },
  {
    q: "Does SELLR work for any kind of Whop product?",
    a: "Yes — courses, communities, templates, newsletters, coaching, software, digital downloads. SELLR adapts its advice to your product type and audience, so the recommendations are always relevant.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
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

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <section ref={ref} id="faq" className="bg-[#e8e4de] py-[100px] px-5 md:px-10">
      <h2 className={`font-fraunces font-light text-[clamp(48px,7vw,80px)] tracking-[-0.04em] text-center mb-12 text-[#2a1a14] transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        FAQs
      </h2>

      <div className={`max-w-[680px] mx-auto bg-[rgba(240,237,232,0.70)] rounded-3xl border border-[#e0d8d0] overflow-hidden transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-[#e0d8d0] last:border-b-0">
            <button
              onClick={() => toggleItem(i)}
              className="w-full flex items-center justify-between px-6 py-5 bg-transparent text-left font-figtree font-medium text-base text-[#2a1a14] gap-4 transition-colors hover:bg-[rgba(42,26,20,0.04)]"
            >
              {faq.q}
              <div
                className={`w-7 h-7 rounded-full border-[1.5px] border-dashed flex items-center justify-center text-base flex-shrink-0 transition-all duration-300 ${
                  openIndex === i
                    ? "rotate-45 border-[#c4724a] text-[#c4724a]"
                    : "border-[#e0d8d0] text-[#5a3a2e]"
                }`}
              >
                +
              </div>
            </button>
            <div
              className="overflow-hidden transition-all duration-400"
              style={{
                maxHeight: openIndex === i ? "300px" : "0",
              }}
            >
              <div className="px-6 pb-5 pt-1 mx-2 mb-2 bg-white/60 rounded-b-2xl">
                <p className="font-figtree font-light text-[15px] text-[#5a3a2e] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
