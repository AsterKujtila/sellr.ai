"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center justify-between px-5 md:px-10 transition-all duration-400 border-b ${
          scrolled
            ? "bg-[#f0ede8]/88 backdrop-blur-xl border-[#e0d8d0]"
            : "bg-transparent border-transparent"
        }`}
      >
        <Link
          href="#hero"
          className="flex items-center gap-2.5 bg-[#2a1a14] text-white px-5 py-2 rounded-full font-figtree font-bold text-base cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md"
        >
          sellr
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="#features"
            className="font-figtree font-normal text-[15px] text-[#2a1a14]/60 px-4 py-2 rounded-full transition-all duration-200 hover:text-[#2a1a14] hover:bg-[#2a1a14]/5"
          >
            Features
          </Link>
          <Link
            href="#demo"
            className="font-figtree font-normal text-[15px] text-[#2a1a14]/60 px-4 py-2 rounded-full transition-all duration-200 hover:text-[#2a1a14] hover:bg-[#2a1a14]/5"
          >
            How it works
          </Link>
          <Link
            href="#waitlist"
            className="font-figtree font-normal text-[15px] text-[#2a1a14]/60 px-4 py-2 rounded-full transition-all duration-200 hover:text-[#2a1a14] hover:bg-[#2a1a14]/5"
          >
            Pricing
          </Link>
          <Link href="#waitlist" className="btn-terra">
            Get started &rarr;
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden flex items-center justify-center w-12 h-12 rounded-full bg-[#e8e4de]"
          aria-label="Open menu"
        >
          <div className="grid grid-cols-3 gap-1">
            {[...Array(9)].map((_, i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#2a1a14]" />
            ))}
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[200] bg-[#2d3a45] flex flex-col p-6 transition-all duration-400 origin-top ${
          menuOpen
            ? "scale-y-100 opacity-100 pointer-events-auto"
            : "scale-y-0 opacity-0 pointer-events-none"
        }`}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className={`absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white text-xl flex items-center justify-center transition-transform duration-300 hover:bg-white/20 ${
            menuOpen ? "rotate-90" : ""
          }`}
        >
          &times;
        </button>

        <div className="bg-white/5 border border-white/10 rounded-[20px] p-2 mt-20">
          {[
            { label: "Products", href: "#features", icon: "✦" },
            { label: "About", href: "#demo", icon: "✦" },
            { label: "Learn", href: "#faq", icon: "→" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between px-3 py-4 border-b border-white/10 last:border-b-0 text-white font-figtree font-medium text-[17px] rounded-xl transition-colors hover:bg-white/5"
            >
              {item.label}
              <span className="opacity-50 text-lg">{item.icon}</span>
            </Link>
          ))}
        </div>

        <div className="mt-auto">
          <Link
            href="#waitlist"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center bg-[#2a1a14] text-white py-4 rounded-full font-figtree font-bold text-base transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Get on Whop
          </Link>
        </div>
      </div>
    </>
  )
}
