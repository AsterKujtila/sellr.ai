"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"

const chips = [
  "How do I write a better offer title?",
  "My conversion rate is 1.2% — help",
  "Write a Whop product description",
  "How do I price my community?",
  "What makes a Whop offer convert?",
  "Roast my current offer copy",
]

const responses = [
  "Your offer title is doing too much heavy lifting. The best Whop titles answer one question: 'What will I be able to DO after this?' Try starting with a transformation: 'Go from X to Y in Z time.' Keep it under 8 words and test 2 versions.",
  "A 1.2% conversion rate tells me your traffic is qualified but your offer page isn't closing the deal. Three quick wins: (1) Lead with a bold outcome statement, not a description. (2) Add 2-3 real testimonials above the fold. (3) Make your price feel like a steal with a comparison anchor.",
  "Here's a high-converting Whop product description formula: Start with the pain. Then the promise. Then proof. Then the price as relief. Example: 'Struggling to get consistent Whop sales? [Pain] This template bundle gives you 47 proven frameworks that top sellers use every day. [Promise] Used by 300+ creators to 2x revenue. [Proof] $27 — less than one lost sale. [Price as relief]'",
  "Pricing a community on Whop comes down to value anchoring. Price it 10x lower than the result you deliver. If your community helps members make $500/mo extra, $47/mo feels like a no-brainer. Most creators underprice. The problem usually isn't price — it's unclear value.",
  "The #1 thing that makes a Whop offer convert: specificity. Vague offers get ignored. 'Make money online' loses. '47 email templates that generated $180k in 6 months' wins. Be brutally specific about who it's for, what they'll get, and the exact outcome.",
  "Okay, roast mode: Your offer copy is probably too long AND too vague at the same time. Cut it in half. Kill every sentence that starts with 'I' or 'We'. Lead with the reader's problem. End every section with a micro-commitment. You've got 8 seconds — make them count.",
]

function SellrThinking() {
  return (
    <div className="sellr-thinking scale-[0.85] origin-left">
      <span>sellr</span>
      <div className="st-dots">
        <div className="st-dot" />
        <div className="st-dot" />
        <div className="st-dot" />
      </div>
    </div>
  )
}

export function DemoSection() {
  const [messages, setMessages] = useState<{ type: "user" | "ai"; text: string }[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [used, setUsed] = useState(false)
  const [showNudge, setShowNudge] = useState(false)
  const [typingText, setTypingText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesRef = useRef<HTMLDivElement>(null)
  const responseIndex = useRef(0)
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.12 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const scrollToBottom = () => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }

  const sendMessage = (text: string) => {
    if (loading || !text.trim()) return
    if (used) {
      setShowNudge(true)
      return
    }

    setUsed(true)
    setLoading(true)
    setMessages((prev) => [...prev, { type: "user", text: text.trim() }])
    setInput("")
    
    setTimeout(scrollToBottom, 50)

    const response = responses[responseIndex.current % responses.length]
    responseIndex.current++

    // Show thinking, then type response
    setTimeout(() => {
      setIsTyping(true)
      setTypingText("")
      
      let i = 0
      const interval = setInterval(() => {
        if (i < response.length) {
          setTypingText(response.slice(0, i + 1))
          i++
          scrollToBottom()
        } else {
          clearInterval(interval)
          setIsTyping(false)
          setMessages((prev) => [...prev, { type: "ai", text: response }])
          setTypingText("")
          setLoading(false)
          setTimeout(() => setShowNudge(true), 800)
        }
      }, 22)
    }, 800 + Math.random() * 600)
  }

  const handleChipClick = (chip: string) => {
    if (!used) {
      setInput(chip)
      sendMessage(chip)
    }
  }

  return (
    <section ref={sectionRef} id="demo" className="bg-[#f0ede8] py-[100px] px-5 md:px-10">
      <div className="max-w-[720px] mx-auto text-center">
        <div className="font-figtree text-[11px] font-semibold tracking-[0.12em] text-[#c4724a] uppercase mb-4">
          <span className="mr-1">■</span> Live Demo
        </div>
        <h2 className="font-fraunces font-light text-[clamp(40px,6vw,72px)] tracking-[-0.03em] leading-[1.05] text-[#2a1a14] mb-3">
          Try SELLR<br />
          <em className="italic text-[#c4724a]">right now.</em>
        </h2>
        <p className="font-figtree font-light text-base text-[#5a3a2e] mb-10">
          No sign-up. No credit card. Just type.
        </p>

        {/* Demo Card */}
        <div className={`bg-white rounded-[32px] shadow-lg overflow-hidden text-left transition-all duration-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-[0.92]"}`}>
          {/* Header */}
          <div className="px-5 py-4 border-b border-[#e0d8d0] flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#2a1a14] text-white flex items-center justify-center font-figtree font-bold text-[15px]">
              S
            </div>
            <div>
              <div className="font-figtree font-semibold text-[15px] text-[#2a1a14]">SELLR</div>
              <div className="font-figtree text-xs text-[#8a7a74]">AI Sales Coach for Whop</div>
            </div>
            <div className="ml-auto flex items-center gap-1.5 bg-[rgba(74,222,128,0.10)] text-[#16a34a] px-3 py-1 rounded-full font-figtree text-xs font-semibold">
              <div className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-[dotPing_2s_infinite]" />
              Live
            </div>
          </div>

          {/* Chips */}
          <div className="flex gap-2 overflow-x-auto px-5 py-3.5 border-b border-[#e0d8d0] hide-scrollbar">
            {chips.map((chip) => (
              <button
                key={chip}
                onClick={() => handleChipClick(chip)}
                disabled={used}
                className="flex-shrink-0 bg-[#e8e4de] rounded-full px-3.5 py-1.5 border border-[#e0d8d0] font-figtree text-[13px] text-[#5a3a2e] whitespace-nowrap transition-all hover:bg-[#f5e8e0] hover:border-[#c4724a] hover:text-[#c4724a] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div ref={messagesRef} className="min-h-[240px] max-h-[340px] overflow-y-auto px-5 py-5 flex flex-col gap-4">
            {messages.length === 0 && !isTyping && (
              <div className="flex-1 flex items-center justify-center font-fraunces italic font-light text-lg text-[rgba(42,26,20,0.20)]">
                Ask me anything about your Whop store...
              </div>
            )}
            
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[75%] px-4 py-3 font-figtree text-sm leading-relaxed animate-msg-in ${
                  msg.type === "user"
                    ? "self-end bg-[#2a1a14] text-white rounded-[18px_18px_4px_18px]"
                    : "self-start bg-[#e8e4de] text-[#2a1a14] rounded-[18px_18px_18px_4px] border border-[#e0d8d0] max-w-[82%]"
                }`}
              >
                {msg.text}
              </div>
            ))}
            
            {loading && !isTyping && (
              <div className="self-start flex items-center gap-2 py-2 animate-msg-in">
                <SellrThinking />
              </div>
            )}
            
            {isTyping && (
              <div className="self-start max-w-[82%] bg-[#e8e4de] text-[#2a1a14] rounded-[18px_18px_18px_4px] border border-[#e0d8d0] px-5 py-4 font-figtree text-sm leading-relaxed animate-msg-in">
                {typingText}
                <span className="inline-block w-0.5 h-3.5 bg-[#c4724a] ml-0.5 align-middle animate-cursor-blink" />
              </div>
            )}
          </div>

          {/* Nudge */}
          {showNudge && (
            <div className="mx-5 mb-5 px-4 py-3 rounded-[14px] bg-[#f5e8e0] border border-[rgba(196,114,74,0.20)] font-figtree text-[13px] text-[#5a3a2e] flex items-center justify-between gap-2.5 animate-[fadeIn_0.4s_ease_0.8s_both]">
              That&apos;s just 1% of what SELLR can do.
              <Link href="#waitlist" className="text-[#c4724a] font-semibold whitespace-nowrap hover:underline">
                Sign up free &rarr;
              </Link>
            </div>
          )}

          {/* Input */}
          <div className="px-5 py-4 border-t border-[#e0d8d0] flex items-end gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  sendMessage(input)
                }
              }}
              placeholder="Ask about your Whop store..."
              maxLength={280}
              rows={1}
              className="flex-1 bg-[#e8e4de] border border-[#e0d8d0] rounded-[20px] px-4 py-3 font-figtree text-sm text-[#2a1a14] placeholder:text-[rgba(42,26,20,0.30)] resize-none min-h-[44px] max-h-[120px] overflow-y-auto outline-none transition-colors focus:border-[#c4724a]"
            />
            <div className="font-mono text-[10px] text-[rgba(42,26,20,0.25)] self-end pb-3.5">
              {input.length}/280
            </div>
            <button
              onClick={() => sendMessage(input)}
              className="w-11 h-11 rounded-full bg-[#c4724a] text-white flex items-center justify-center flex-shrink-0 transition-all hover:bg-[#e8956d] hover:-translate-y-0.5 hover:shadow-sm active:scale-95"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
