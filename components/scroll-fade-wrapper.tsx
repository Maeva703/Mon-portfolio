"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import type { ReactNode } from "react"

interface ScrollFadeWrapperProps {
  children: ReactNode
  delay?: number
  className?: string
}

export default function ScrollFadeWrapper({ children, delay = 0, className = "" }: ScrollFadeWrapperProps) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div ref={ref} className={className}>
      <div
        className={`transition-all duration-[1200ms] ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        style={{
          transitionDelay: `${delay}ms`,
        }}
      >
        {children}
      </div>
    </div>
  )
}
