"use client"

import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import ProjectCard from "@/components/project-card"
import { projects } from "@/lib/projects"
import { useLanguage } from "@/components/language-provider"

/** Projects browse sideways, so the page does not turn into a long stack. */
export default function ProjectRail() {
  const railRef = useRef<HTMLUListElement>(null)
  const [progress, setProgress] = useState(0)
  const { language } = useLanguage()

  const onScroll = () => {
    const rail = railRef.current
    if (!rail) return
    const max = rail.scrollWidth - rail.clientWidth
    setProgress(max > 0 ? rail.scrollLeft / max : 0)
  }

  const move = (direction: 1 | -1) => {
    const rail = railRef.current
    const slide = rail?.firstElementChild as HTMLElement | null
    if (rail && slide) rail.scrollBy({ left: direction * (slide.offsetWidth + 20), behavior: "smooth" })
  }

  const button = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition hover:border-primary hover:text-primary disabled:opacity-30"

  return (
    <div>
      <ul ref={railRef} onScroll={onScroll} tabIndex={0} aria-label={language === "id" ? "Daftar proyek" : "Project list"} className="scrollbar-none -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 md:-mx-8 md:scroll-px-8 md:px-8">
        {projects.map((project) => (
          <li key={project.slug} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]">
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-4">
        <button type="button" onClick={() => move(-1)} disabled={progress <= 0.01} className={button} aria-label={language === "id" ? "Proyek sebelumnya" : "Previous project"}>
          <ChevronLeft size={20} />
        </button>
        <button type="button" onClick={() => move(1)} disabled={progress >= 0.99} className={button} aria-label={language === "id" ? "Proyek berikutnya" : "Next project"}>
          <ChevronRight size={20} />
        </button>
        <div aria-hidden className="h-0.5 mr-16 flex-1 bg-border md:mr-0">
          <div className="h-full bg-primary transition-[width] duration-150" style={{ width: `${12 + progress * 88}%` }} />
        </div>
      </div>
    </div>
  )
}
