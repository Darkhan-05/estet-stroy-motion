"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/data"
import { motion } from "framer-motion"

export function ProjectsSection() {
  return (
    <section id="projects" className="relative bg-background py-24 lg:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-accent/3 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 lg:mb-20"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Наши объекты
          </span>
          <h2 className="max-w-lg text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl xl:text-6xl">
            Наши жилые{" "}
            <span className="text-gradient-gold">комплексы</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 h-[2px] bg-gradient-to-r from-accent to-transparent"
          />
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Каждый проект — это продуманное пространство для комфортной жизни
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={i === 0 ? "md:col-span-2" : ""}
            >
              <Link href={`/projects/${project.slug}`} className="group relative block overflow-hidden rounded-2xl">
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
                  {/* Image */}
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500" />

                  {/* Glass overlay on hover */}
                  <div className="absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Status badge */}
                  <div className="absolute left-6 top-6">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold backdrop-blur-md ${project.status === "Сдан"
                          ? "bg-green-500/20 text-green-300 border border-green-500/30"
                          : project.status === "В продаже"
                            ? "bg-accent/20 text-accent border border-accent/30"
                            : "bg-white/10 text-white/80 border border-white/20"
                        }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${project.status === "Сдан" ? "bg-green-400" : project.status === "В продаже" ? "bg-accent animate-pulse" : "bg-white/60"
                        }`} />
                      {project.status}
                    </span>
                  </div>

                  {/* Action button (appears on hover) */}
                  <div className="absolute right-6 top-6 translate-x-4 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg">
                      <ArrowUpRight className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white lg:text-3xl transition-colors group-hover:text-accent">
                          {project.name}
                        </h3>
                        <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/60">
                          <span className="glass rounded-full px-3 py-1 text-xs">{project.class} класс</span>
                          <span className="glass rounded-full px-3 py-1 text-xs">{project.floors} этажей</span>
                          <span className="glass rounded-full px-3 py-1 text-xs">{project.area || project.apartments}</span>
                        </div>
                      </div>

                      {/* Year / info */}
                      <div className="hidden text-right sm:block">
                        <span className="text-lg font-bold text-accent">{project.pricePerSqm}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
