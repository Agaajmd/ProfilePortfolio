"use client"

import Image from "next/image"
import { ArrowUpRight, Check, Github, Share2 } from "lucide-react"
import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { resolveProjectImagePath, type ProjectItem } from "@/lib/projects"
import { shareLink } from "@/lib/share"

export default function ProjectCard({ title, description, descriptionId, image, liveUrl, githubUrl, slug }: ProjectItem) {
  const { t, language } = useLanguage()
  const [copied, setCopied] = useState(false)
  const text = language === "id" ? descriptionId : description

  const handleShare = async () => {
    const url = `${window.location.origin}/work/${slug}`
    if ((await shareLink({ title: `${title} | Nur Jagad Muhammad Dani`, text, url })) === "copied") {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  const link = "inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold transition-colors hover:text-primary"

  return (
    <article className="group flex h-full flex-col">
      <a href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${title} - ${t.work.live}`} className="relative block aspect-[4/5] overflow-hidden rounded-lg border border-border bg-white">
        {image && (
          <Image
            src={resolveProjectImagePath(image)}
            alt={`${title} - ${text}`}
            fill
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 360px"
            quality={72}
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}
      </a>

      <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
      <p className="mt-1 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>

      <div className="mt-2 flex items-center gap-5 border-t border-border pt-1">
        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={`${link} text-primary`}>
          {t.work.live}
          <ArrowUpRight size={16} />
        </a>
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={link}>
            <Github size={16} />
            {t.work.code}
          </a>
        )}
        <button type="button" onClick={() => void handleShare()} className={`${link} ml-auto`}>
          {copied ? <Check size={16} /> : <Share2 size={16} />}
          <span aria-live="polite">{copied ? t.work.copied : t.work.share}</span>
        </button>
      </div>
    </article>
  )
}
