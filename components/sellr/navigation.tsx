"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false)
    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 300)
  }

  const handleWhopClick = () => {
    window.location.href = 'https://whop.com'
  }

  return (
    <>
      {/* Logo Pill - Fixed */}
      <div 
        className={`fixed top-4 left-4 z-50 transition-all duration-700 ease-out ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-[#2a1a14] text-white px-4 py-2 rounded-full font-bold text-sm tracking-wide shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
        >
          sellr
        </div>
      </div>

      {/* Menu Button - Fixed */}
      <button
        onClick={() => setIsMenuOpen(true)}
        className={`fixed top-4 right-4 z-50 w-12 h-12 bg-[#e5e2dd] backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-700 ease-out hover:bg-[#d5d2cd] hover:scale-110 active:scale-95 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        } ${isMenuOpen ? "opacity-0 pointer-events-none" : ""}`}
        style={{ transitionDelay: "100ms" }}
        aria-label="Open menu"
      >
        <div className="grid grid-cols-3 gap-1">
          {[...Array(9)].map((_, i) => (
            <div 
              key={i} 
              className="w-1.5 h-1.5 bg-[#2a1a14]/70 rounded-full" 
            />
          ))}
        </div>
      </button>

      {/* Full Screen Menu Overlay */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-500 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Background */}
        <div 
          className={`absolute inset-0 bg-[#2d3a45] transition-transform duration-500 origin-top ${
            isMenuOpen ? "scale-y-100" : "scale-y-0"
          }`} 
        />
        
        {/* Close Button */}
        <button
          onClick={() => setIsMenuOpen(false)}
          className={`absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:rotate-90 active:scale-95 ${
            isMenuOpen ? "opacity-100 delay-300" : "opacity-0"
          }`}
          aria-label="Close menu"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Menu Content */}
        <div className="relative h-full flex flex-col justify-center px-6 md:px-12">
          <nav className="space-y-0">
            {[
              { label: "Products", hasSubmenu: true, section: "features" },
              { label: "About", hasSubmenu: true, section: "about" },
              { label: "Learn", hasSubmenu: false, section: "faq" },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`border-t border-white/20 transition-all duration-500 ${
                  index === 2 ? "border-b" : ""
                } ${isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                style={{ transitionDelay: isMenuOpen ? `${300 + index * 100}ms` : "0ms" }}
              >
                <button 
                  onClick={() => handleNavClick(item.section)}
                  className="w-full py-6 flex items-center justify-between text-white hover:text-[#c4724a] transition-colors group"
                >
                  <span className="text-2xl md:text-3xl font-light group-hover:translate-x-2 transition-transform duration-300">{item.label}</span>
                  {item.hasSubmenu ? (
                    <span className="text-2xl opacity-60 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300">+</span>
                  ) : (
                    <span className="text-2xl opacity-60 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">-</span>
                  )}
                </button>
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div 
            className={`mt-12 transition-all duration-500 ${
              isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isMenuOpen ? "600ms" : "0ms" }}
          >
            <button 
              onClick={handleWhopClick}
              className="w-full py-4 bg-[#f0ede8] text-[#2a1a14] rounded-full text-lg font-semibold transition-all duration-300 hover:bg-white hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
            >
              Get on Whop
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
