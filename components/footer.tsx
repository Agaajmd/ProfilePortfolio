"use client"

import Link from "next/link"
import { Github, Linkedin, Instagram, Mail, Facebook } from "lucide-react"
import { useLanguage } from "./language-provider"

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer id="footer" className="relative overflow-hidden bg-secondary/50 pb-24 pt-8 md:pb-8 dark:bg-secondary/20">
      {/* Soft static shapes - disabled on mobile to prevent lag */}
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-25 hidden md:block">
        <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-20 right-1/4 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="text-xl font-bold text-primary">
              <span className="inline-block md:transition-transform md:duration-200 md:hover:scale-[1.03]">
                Agaaa
              </span>
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">{t.footer.role}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:justify-end md:gap-4">
            {[
              { icon: Github, href: "https://github.com/agaajmd", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/nurjagadmuhammaddani", label: "LinkedIn" },
              { icon: Facebook, href: "https://www.facebook.com/nur.jmd.3", label: "Facebook" },
              { icon: Instagram, href: "https://www.instagram.com/n.agaaa", label: "Instagram" },
              { icon: Mail, href: "mailto:n.jagadmd@gmail.com", label: "Email" },
            ].map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-background text-foreground md:transition-colors md:hover:bg-primary md:hover:text-white active:bg-primary active:text-white"
                aria-label={item.label}
              >
                {/* Simple hover ring - desktop only */}
                <span className="hidden md:block absolute inset-0 rounded-full bg-primary/10 opacity-0 transition duration-200 group-hover:opacity-100" />
                <item.icon size={20} className="relative z-10 md:transition-transform md:duration-150 md:group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Nur Jagad Muhammad Dani. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
