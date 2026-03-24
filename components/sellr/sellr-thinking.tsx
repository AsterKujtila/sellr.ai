"use client"

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const DEFAULT_MESSAGES = [
  "Analyzing your store...",
  "Thinking like a top seller...",
  "Crafting your strategy...",
  "Running the numbers...",
  "Almost there..."
]

interface SellrThinkingProps {
  message?: string
  messages?: string[]
  className?: string
}

export function SellrThinking({ message, messages = DEFAULT_MESSAGES, className }: SellrThinkingProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 50)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (message) return // Skip rotation if static message provided
    
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length)
    }, 2500)
    
    return () => clearInterval(interval)
  }, [message, messages])

  const displayMessage = message || messages[currentMessageIndex]

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      {/* Main Pill */}
      <div 
        className={cn(
          "sellr-thinking-pill flex items-center gap-3 px-5 h-11 rounded-full transition-all duration-300",
          isVisible 
            ? "opacity-100 scale-100" 
            : "opacity-0 scale-80"
        )}
        style={{
          backgroundColor: '#2a1a14',
          animation: isVisible ? 'breathe 2s ease-in-out infinite' : 'none',
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
        {/* Logo Text */}
        <span className="text-white font-semibold text-sm tracking-wide">
          sellr
        </span>
        
        {/* Animated Dots */}
        <div className="flex items-center gap-1.5">
          <span 
            className="w-1.5 h-1.5 rounded-full"
            style={{ 
              backgroundColor: '#c4724a',
              animation: 'dotBounce 0.6s ease-in-out infinite'
            }} 
          />
          <span 
            className="w-1.5 h-1.5 rounded-full"
            style={{ 
              backgroundColor: '#c4724a',
              animation: 'dotBounce 0.6s ease-in-out infinite 0.15s'
            }} 
          />
          <span 
            className="w-1.5 h-1.5 rounded-full"
            style={{ 
              backgroundColor: '#c4724a',
              animation: 'dotBounce 0.6s ease-in-out infinite 0.3s'
            }} 
          />
        </div>
      </div>

      {/* Status Message */}
      <p 
        className={cn(
          "text-[13px] italic text-center transition-opacity duration-300",
          isVisible ? "opacity-100" : "opacity-0"
        )}
        style={{ color: '#8a7a74' }}
        key={displayMessage}
      >
        <span className="animate-fade-message">{displayMessage}</span>
      </p>
    </div>
  )
}

// Full screen loading overlay variant
interface SellrThinkingOverlayProps {
  message?: string
  messages?: string[]
}

export function SellrThinkingOverlay({ message, messages }: SellrThinkingOverlayProps) {
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(240, 237, 232, 0.95)' }}
    >
      <SellrThinking message={message} messages={messages} />
    </div>
  )
}

// Inline variant for smaller contexts
interface SellrThinkingInlineProps {
  className?: string
}

export function SellrThinkingInline({ className }: SellrThinkingInlineProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div 
        className="flex items-center gap-2 px-3 h-7 rounded-full"
        style={{ backgroundColor: '#2a1a14' }}
      >
        <span className="text-white font-medium text-xs">sellr</span>
        <div className="flex items-center gap-1">
          <span 
            className="w-1 h-1 rounded-full"
            style={{ 
              backgroundColor: '#c4724a',
              animation: 'dotBounce 0.6s ease-in-out infinite'
            }} 
          />
          <span 
            className="w-1 h-1 rounded-full"
            style={{ 
              backgroundColor: '#c4724a',
              animation: 'dotBounce 0.6s ease-in-out infinite 0.15s'
            }} 
          />
          <span 
            className="w-1 h-1 rounded-full"
            style={{ 
              backgroundColor: '#c4724a',
              animation: 'dotBounce 0.6s ease-in-out infinite 0.3s'
            }} 
          />
        </div>
      </div>
    </div>
  )
}
