"use client"

import { useRef } from "react"
import { motion, useScroll } from "framer-motion"
import { useLanguage } from "./language-provider"

export default function Experience() {
  const { t } = useLanguage()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] })

  return (
    <section id="experience">
      <div className="section-container grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
        <h2 className="section-title">{t.experience.title}</h2>
        <div>
          <ol ref={listRef} className="relative space-y-10 pl-7">
            <span aria-hidden className="absolute bottom-1 left-[5px] top-1 w-px bg-border" />
            <motion.span aria-hidden className="absolute bottom-1 left-[4px] top-1 w-[3px] origin-top rounded-full bg-primary" style={{ scaleY: scrollYProgress }} />
            {t.experience.items.map((item) => (
              <li key={`${item.place}-${item.period}`} className="relative">
                <span aria-hidden className="absolute -left-7 top-1.5 h-[13px] w-[13px] rounded-full border-2 border-primary bg-background" />
                <p className="text-sm text-muted-foreground">{item.period}</p>
                <h3 className="mt-1 font-display text-xl font-bold">{item.role}</h3>
                <p className="font-medium text-primary">{item.place}</p>
                {item.detail && <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">{item.detail}</p>}
              </li>
            ))}
          </ol>

          <h3 className="mb-4 mt-14 font-display text-2xl font-bold">{t.experience.eduTitle}</h3>
          <ul className="divide-y divide-border border-y border-border">
            {t.experience.education.map((school) => (
              <li key={school.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="font-medium">{school.name}</span>
                <span className="shrink-0 text-sm text-muted-foreground">{school.by}</span>
              </li>
            ))}
          </ul>

          <h3 className="mb-4 mt-14 font-display text-2xl font-bold">{t.experience.certTitle}</h3>
          <ul className="divide-y divide-border border-y border-border">
            {t.experience.certs.map((cert) => (
              <li key={cert.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="font-medium">{cert.name}</span>
                <span className="shrink-0 text-sm text-muted-foreground">{cert.by}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
