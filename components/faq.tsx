"use client"

import { Plus } from "lucide-react"
import { useLanguage } from "./language-provider"
import { faq } from "@/lib/faq"

export default function Faq() {
  const { language } = useLanguage()

  return (
    <section id="faq" className="bg-secondary/60 dark:bg-secondary/30">
      <div className="section-container grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
        <h2 className="section-title">{language === "id" ? "Tanya jawab" : "Questions"}</h2>
        <div className="divide-y divide-border border-y border-border">
          {faq[language].map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium [&::-webkit-details-marker]:hidden">
                <h3>{item.q}</h3>
                <Plus size={18} className="shrink-0 text-primary transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-4 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
