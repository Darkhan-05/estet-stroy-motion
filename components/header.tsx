"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Phone, ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О нас" },
  { href: "/projects", label: "Проекты" },
  { href: "/apartments", label: "Планировки" },
  { href: "/mortgage", label: "Ипотека" },
  { href: "/contacts", label: "Контакты" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isMobileMenuOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? "bg-background/80 shadow-[0_1px_0_rgba(212,175,55,0.1)] py-3 backdrop-blur-xl"
          : "bg-transparent py-5 lg:py-6"
          }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 lg:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3" aria-label="Estet Stroy - На главную">
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-accent/30 bg-background shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-shadow group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]">
              <span className="text-lg font-bold text-gradient-gold">ЭС</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-foreground lg:text-2xl transition-colors group-hover:text-accent">
                ESTET STROY
              </span>
              <span className="text-[9px] font-medium tracking-[0.3em] text-accent/70 uppercase lg:text-[10px]">
                Строительная компания
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Основная навигация">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative rounded-lg px-4 py-2 text-sm font-medium text-foreground/70 transition-all duration-300 hover:text-accent group"
              >
                {link.label}
                <span className="absolute bottom-1 left-1/2 h-[1px] w-0 -translate-x-1/2 bg-accent transition-all duration-300 group-hover:w-3/4" />
              </Link>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="https://wa.me/77017776332"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-foreground/70 transition-all hover:text-accent"
            >
              <Phone className="h-4 w-4" />
              +7 701 777 63 32
            </a>
            <Link
              href="/contacts"
              className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-accent/30 bg-accent/5 px-6 py-2.5 text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_25px_rgba(212,175,55,0.3)]"
            >
              <span className="relative z-10">Связаться</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="flex items-center justify-center rounded-lg p-2 text-foreground transition-colors hover:text-accent lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col items-center justify-center gap-2 px-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 text-3xl font-bold text-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.4 }}
                className="mt-8 flex flex-col items-center gap-4"
              >
                <a
                  href="https://wa.me/77017776332"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-lg font-medium text-foreground/70"
                >
                  <Phone className="h-5 w-5 text-accent" />
                  +7 701 777 63 32
                </a>
                <Link
                  href="/contacts"
                  className="flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-8 py-3 text-base font-semibold text-accent transition-all hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Связаться с нами
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
