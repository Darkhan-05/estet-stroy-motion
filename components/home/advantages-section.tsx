"use client"

import { motion } from "framer-motion"
import { Shield, Award, Users, Building2, TreePine, Ruler } from "lucide-react"

const advantages = [
  {
    icon: Shield,
    title: "Надёжность",
    description: "Все объекты сдаются в срок. 100% выполнение обязательств перед покупателями.",
    accent: "from-amber-500/20 to-yellow-500/20",
  },
  {
    icon: Award,
    title: "Качество",
    description: "Используем только проверенные материалы и технологии строительства.",
    accent: "from-accent/20 to-amber-600/20",
  },
  {
    icon: Users,
    title: "Малоквартирность",
    description: "Камерные дома с небольшим количеством квартир — тишина и уют.",
    accent: "from-yellow-500/20 to-accent/20",
  },
  {
    icon: Building2,
    title: "Комфорт-класс",
    description: "Высокие потолки, просторные планировки, современная архитектура.",
    accent: "from-accent/20 to-yellow-600/20",
  },
  {
    icon: TreePine,
    title: "Инфраструктура",
    description: "Объекты в районах с развитой инфраструктурой и транспортной доступностью.",
    accent: "from-amber-600/20 to-accent/20",
  },
  {
    icon: Ruler,
    title: "Индивидуальные проекты",
    description: "Каждый ЖК строится по уникальному архитектурному проекту.",
    accent: "from-yellow-600/20 to-amber-500/20",
  },
]

export function AdvantagesSection() {
  return (
    <section className="relative overflow-hidden bg-secondary py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
      <div className="absolute left-1/2 top-0 h-[1px] w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/15 to-transparent" />

      {/* Decorative blur */}
      <div className="absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-accent/3 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col items-center gap-4 text-center lg:mb-20"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Наши преимущества
          </span>
          <h2 className="max-w-lg text-balance text-3xl font-bold text-secondary-foreground md:text-4xl lg:text-5xl">
            Почему <span className="text-gradient-gold">Estet Stroy</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent"
          />
        </motion.div>

        {/* Advantages grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="group relative flex h-full flex-col gap-5 rounded-2xl border border-accent/5 bg-card/50 p-7 transition-all duration-500 hover:border-accent/20 hover:shadow-[0_0_50px_rgba(212,175,55,0.05)] lg:p-8">
                {/* Hover gradient bg */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

                {/* Icon */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-accent/10 bg-accent/5 transition-all duration-500 group-hover:border-accent/30 group-hover:bg-accent/10 group-hover:shadow-[0_0_25px_rgba(212,175,55,0.1)]">
                  <item.icon className="h-6 w-6 text-accent transition-transform duration-500 group-hover:scale-110" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-card-foreground transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                {/* Corner decoration */}
                <div className="absolute bottom-4 right-4 h-8 w-8 rounded-full border border-accent/0 transition-all duration-500 group-hover:border-accent/10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
