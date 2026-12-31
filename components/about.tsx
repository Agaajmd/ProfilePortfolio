"use client"

import { useLanguage } from "./language-provider"

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="bg-secondary/60 dark:bg-secondary/30">
      <div className="section-container grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
        <h2 className="section-title">{t.about.title}</h2>
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
          <p className="font-display text-xl font-semibold leading-snug text-foreground md:text-2xl">{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p>{t.about.p3}</p>
          <p>{t.about.p4}</p>
        </div>
      </div>
    </section>
  )
}
