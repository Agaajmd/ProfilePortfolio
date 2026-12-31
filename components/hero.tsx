"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { Download, Mail, MapPin } from "lucide-react"
import { useLanguage } from "./language-provider"

const corners = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
]

export default function Hero() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  // Rack focus: the name starts soft and pulls sharp, like a lens locking on.
  const focus = reduce
    ? {}
    : { initial: { filter: "blur(14px)", opacity: 0.2 }, animate: { filter: "blur(0px)", opacity: 1 } }

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-24 md:grid-cols-[1.35fr_1fr] md:gap-16 md:px-8">
        <div className="relative mx-auto w-52 p-3 sm:w-64 md:order-2 md:w-full md:max-w-sm md:p-4">
          {corners.map((corner) => (
            <motion.span
              key={corner}
              aria-hidden
              className={`absolute h-8 w-8 border-primary ${corner}`}
              initial={{ scale: 1.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 18 }}
            />
          ))}
          <motion.div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary" {...focus} transition={{ duration: 0.9, ease: "easeOut" }}>
            <Image src="/nur-jagad-muhammad-dani.jpg" alt="Nur Jagad Muhammad Dani, full-stack developer di Kota Malang" fill priority quality={72} sizes="(max-width: 768px) 260px, 384px" className="object-cover object-top" />
          </motion.div>
        </div>

        <div className="text-center md:order-1 md:text-left">
          <motion.h1 className="font-display text-[clamp(2.6rem,11vw,5.25rem)] font-extrabold leading-[0.98] tracking-tight" {...focus} transition={{ duration: 1, ease: "easeOut" }}>
            Nur Jagad Muhammad Dani
          </motion.h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground md:mx-0 md:text-xl">{t.hero.tagline}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
            <MapPin size={16} className="text-primary" />
            Kota Malang
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
            <a href="#work" className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 font-semibold text-primary-foreground transition hover:brightness-110 active:scale-95">
              {t.hero.viewWork}
            </a>
            <a href="/CV/Agaaa%20Profesional%20CV.pdf" download="Agaaa_CV.pdf" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-7 font-semibold transition hover:border-primary active:scale-95">
              <Download size={18} />
              {t.hero.downloadCv}
            </a>
            <a href="mailto:n.jagadmd@gmail.com" className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 font-semibold text-primary transition active:scale-95">
              <Mail size={18} />
              {t.hero.contact}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
