"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

type AnimationType = "fadeInUp" | "fadeInDown" | "fadeInLeft" | "fadeInRight" | "scaleIn" | "fadeIn"

interface AnimatedSectionProps {
  children: ReactNode
  animation?: AnimationType
  delay?: number
  className?: string
  threshold?: number
}

export function AnimatedSection({
  children,
  animation = "fadeInUp",
  delay = 0,
  className = "",
  threshold = 0.1,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])

  const animationStyles: Record<AnimationType, { initial: string; animate: string }> = {
    fadeInUp: {
      initial: "opacity-0 translate-y-12",
      animate: "opacity-100 translate-y-0",
    },
    fadeInDown: {
      initial: "opacity-0 -translate-y-12",
      animate: "opacity-100 translate-y-0",
    },
    fadeInLeft: {
      initial: "opacity-0 -translate-x-12",
      animate: "opacity-100 translate-x-0",
    },
    fadeInRight: {
      initial: "opacity-0 translate-x-12",
      animate: "opacity-100 translate-x-0",
    },
    scaleIn: {
      initial: "opacity-0 scale-95",
      animate: "opacity-100 scale-100",
    },
    fadeIn: {
      initial: "opacity-0",
      animate: "opacity-100",
    },
  }

  const style = animationStyles[animation]

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? style.animate : style.initial
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
