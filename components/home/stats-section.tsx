"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

const stats = [
  { value: 6, suffix: "+", label: "Лет на рынке" },
  { value: 5, suffix: "+", label: "Жилых комплексов" },
  { value: 35, suffix: "к+", label: "Квадратных метров" },
  { value: 200, suffix: "+", label: "Счастливых семей" },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps
    let current = 0
    const increment = value / steps

    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 lg:py-32">
      {/* Background decorations */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      <div className="absolute left-0 top-0 h-[1px] w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      <div className="absolute bottom-0 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      {/* Floating accent orbs */}
      <div className="absolute -left-20 top-1/2 h-40 w-40 rounded-full bg-accent/5 blur-[80px]" />
      <div className="absolute -right-20 top-1/3 h-32 w-32 rounded-full bg-accent/5 blur-[60px]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col items-center gap-3 text-center"
            >
              <div className="glass-gold rounded-2xl px-6 py-8 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.1)] w-full">
                <span className="block text-4xl font-bold text-gradient-gold md:text-5xl lg:text-6xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="mt-3 block text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/50 md:text-sm">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
