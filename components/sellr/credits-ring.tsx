"use client"

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface CreditsRingProps {
  current: number
  max: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

export function CreditsRing({ 
  current, 
  max, 
  size = 'md', 
  showLabel = true,
  className 
}: CreditsRingProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0)
  
  const sizes = {
    sm: { width: 48, stroke: 4, fontSize: 'text-xs' },
    md: { width: 80, stroke: 6, fontSize: 'text-lg' },
    lg: { width: 120, stroke: 8, fontSize: 'text-2xl' }
  }
  
  const { width, stroke, fontSize } = sizes[size]
  const radius = (width - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const progress = max > 0 ? Math.min(current / max, 1) : 0
  const offset = circumference - (animatedProgress * circumference)
  
  useEffect(() => {
    // Animate on mount
    const timer = setTimeout(() => {
      setAnimatedProgress(progress)
    }, 100)
    return () => clearTimeout(timer)
  }, [progress])

  const isLow = current < 10
  const isEmpty = current === 0
  
  const strokeColor = isEmpty 
    ? 'stroke-destructive' 
    : isLow 
      ? 'stroke-amber-500' 
      : 'stroke-primary'

  return (
    <div className={cn("flex flex-col items-center gap-1", className)}>
      <div className="relative" style={{ width, height: width }}>
        <svg
          className="transform -rotate-90"
          width={width}
          height={width}
        >
          {/* Background circle */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={stroke}
            className="text-border"
          />
          {/* Progress circle */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={cn(strokeColor, "transition-all duration-1000 ease-out")}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn("font-semibold text-foreground", fontSize)}>
            {current}
          </span>
        </div>
      </div>
      {showLabel && (
        <span className="text-xs text-muted-foreground">
          credits left
        </span>
      )}
    </div>
  )
}
