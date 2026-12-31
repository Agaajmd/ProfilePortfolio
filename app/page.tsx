import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Faq from "@/components/faq"
import { jsonLd } from "@/lib/seo"
import ScrollToTop from "@/components/scroll-to-top"
import dynamic from 'next/dynamic'

const Work = dynamic(() => import('@/components/work'), { ssr: true })

export default function Home() {
  return (
    <>
      <main className="min-h-screen relative z-1">
        <Hero />
        <About />
        <Experience />
        <Work />
        <Faq />
      </main>
      <ScrollToTop />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
