"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image with parallax feel */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero-building.jpg"
          alt="Жилой комплекс Estet Stroy в Кокшетау"
          fill
          className="object-cover"
          priority
          quality={90}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

      {/* Noise */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* Decorative lines */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "120px" }}
        transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
        className="absolute left-8 top-1/4 w-[1px] bg-gradient-to-b from-transparent via-accent/40 to-transparent hidden lg:block"
      />
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "80px" }}
        transition={{ duration: 1.2, delay: 1.8, ease: "easeOut" }}
        className="absolute right-12 top-1/3 w-[1px] bg-gradient-to-b from-transparent via-accent/20 to-transparent hidden lg:block"
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 text-center">
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Кокшетау
        </motion.span>

        {/* Heading - word by word reveal */}
        <div className="max-w-5xl overflow-hidden">
          <motion.h1
            className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              Строим{" "}
            </motion.span>
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              будущее
            </motion.span>
            <br className="hidden sm:block" />
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {" "}в{" "}
            </motion.span>
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block text-gradient-gold"
            >
              Кокшетау
            </motion.span>
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-white/70 md:text-xl"
        >
          Жилые комплексы премиум-класса и современные частные дома.
          Воплощаем мечты об идеальном жилье с 2015 года.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.5 }}
          className="mt-12 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/projects"
            className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-all hover:shadow-[0_0_40px_rgba(212,175,55,0.3)]"
          >
            <span>Смотреть проекты</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/apartments"
            className="group flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-md transition-all hover:border-accent/40 hover:bg-white/10"
          >
            <span>Узнать цены</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>


    </section>
  )
}
