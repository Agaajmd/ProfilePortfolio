"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

type Language = "en" | "id"

type Dictionary = {
  nav: {
    home: string
    about: string
    experience: string
    work: string
    social: string
  }
  hero: {
    welcome: string
    intro: string
    tagline: string
    viewWork: string
    contact: string
    downloadCv: string
  }
  about: {
    title: string
    role: string
    p1: string
    p2: string
    p3: string
    p4: string
  }
  experience: {
    title: string
    certTitle: string
    eduTitle: string
    education: { name: string; by: string }[]
    items: { period: string; role: string; place: string; detail: string }[]
    certs: { name: string; by: string }[]
  }
  work: {
    title: string
    subtitle: string
    photography: string
    photographySubtitle: string
    live: string
    code: string
    share: string
    copied: string
    shareError: string
  }
  footer: {
    role: string
    rights: string
  }
}

const dictionary: Record<Language, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      work: "Work",
      social: "Social Media",
    },
    hero: {
      welcome: "Welcome to my portfolio",
      intro: "Hi! My Name is",
      tagline: "Full-stack developer in Malang. I build web apps for real operations, and I photograph what is around me.",
      viewWork: "View My Work",
      contact: "Contact",
      downloadCv: "Download CV",
    },
    about: {
      title: "About Me",
      role: "Full-stack Developer & Photographer",
      p1: "I design and build enterprise-scale web applications, logistics management (ERP) systems and online reservation platforms.",
      p2: "I have led development teams, made apps render faster and respond better, and used SEO to make products easier to find.",
      p3: "Beyond my technical skills, I have strong leadership soft skills. My experience as a Drama Producer for Bulan Bahasa trained me in time management and team organization. I am also certified in AI fundamentals from Dicoding Academy.",
      p4: "I studied Software Engineering at SMK Telkom Malang, I am now studying Information Systems at Universitas Terbuka, and I am open to project collaborations.",
    },
    experience: {
      title: "Experience",
      certTitle: "Certifications",
      eduTitle: "Education",
      education: [
        { name: "Information Systems, Universitas Terbuka", by: "2026 - 2030" },
        { name: "Software Engineering, SMK Telkom Malang", by: "2023 - 2026" },
      ],
      items: [
        { period: "Sep 2026 - now", role: "Information Technology Consultant", place: "Youngtive Cipta Nusantara", detail: "" },
        { period: "Jun 2026 - now", role: "Frontend Developer", place: "Machine Vision Indonesia", detail: "" },
        { period: "Nov 2025 - May 2026", role: "Frontend Developer", place: "Machine Vision Indonesia", detail: "Developed and optimized a responsive ERP web app, integrated the APIs and collaborated with the team through Git." },
      ],
      certs: [
        { name: "Fullstack Developer Competency (Very Competent)", by: "DOT Indonesia, Apr 2026" },
        { name: "Building Gen AI Applications with Microsoft Azure", by: "Dicoding, Jun 2026" },
        { name: "Implementing Data Science with Microsoft Fabric", by: "Dicoding, May 2026" },
        { name: "TOEIC Listening and Reading", by: "International Test Center, Aug 2025" },
        { name: "Siswa Tersertifikasi Gemini", by: "Google for Education, Feb 2026" },
        { name: "Belajar Dasar AI", by: "Dicoding, Nov 2025" },
      ],
    },
    work: {
      title: "My Work",
      subtitle: "Check out some of my recent projects",
      photography: "Photography",
      photographySubtitle: "Explore my photography collection",
      live: "Live",
      code: "Code",
      share: "Share",
      copied: "Link copied",
      shareError: "Unable to share right now",
    },
    footer: {
      role: "Full-stack Developer & Photographer",
      rights: "All rights reserved.",
    },
  },
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      experience: "Pengalaman",
      work: "Proyek",
      social: "Media Sosial",
    },
    hero: {
      welcome: "Selamat datang di portofolio saya",
      intro: "Halo! Nama saya",
      tagline: "Full-stack developer di Malang. Saya membangun aplikasi web untuk kebutuhan operasional nyata, dan memotret hal di sekitar saya.",
      viewWork: "Lihat Proyek",
      contact: "Kontak",
      downloadCv: "Unduh CV",
    },
    about: {
      title: "Tentang Saya",
      role: "Full-stack Developer & Fotografer",
      p1: "Saya merancang dan membangun aplikasi web skala enterprise, sistem manajemen logistik (ERP), dan platform reservasi online.",
      p2: "Saya pernah memimpin tim pengembangan, mempercepat render dan respons aplikasi, serta menerapkan SEO agar produk lebih mudah ditemukan.",
      p3: "Selain kemampuan teknis, saya juga memiliki soft skill kepemimpinan yang kuat. Pengalaman sebagai Produser Drama pada acara Bulan Bahasa melatih saya dalam manajemen waktu dan organisasi tim. Saya juga memiliki sertifikasi dasar AI dari Dicoding Academy.",
      p4: "Saya lulusan Rekayasa Perangkat Lunak SMK Telkom Malang, kini kuliah Sistem Informasi di Universitas Terbuka, dan terbuka untuk kolaborasi proyek.",
    },
    experience: {
      title: "Pengalaman",
      certTitle: "Sertifikasi",
      eduTitle: "Pendidikan",
      education: [
        { name: "Sistem Informasi, Universitas Terbuka", by: "2026 - 2030" },
        { name: "Rekayasa Perangkat Lunak, SMK Telkom Malang", by: "2023 - 2026" },
      ],
      items: [
        { period: "Sep 2026 - sekarang", role: "Konsultan Teknologi Informasi", place: "Youngtive Cipta Nusantara", detail: "" },
        { period: "Jun 2026 - sekarang", role: "Frontend Developer", place: "Machine Vision Indonesia", detail: "" },
        { period: "Nov 2025 - Mei 2026", role: "Frontend Developer", place: "Machine Vision Indonesia", detail: "Mengembangkan dan mengoptimalkan aplikasi web ERP responsif, mengintegrasikan API, dan berkolaborasi dengan tim lewat Git." },
      ],
      certs: [
        { name: "Fullstack Developer Competency (Very Competent)", by: "DOT Indonesia, Apr 2026" },
        { name: "Building Gen AI Applications with Microsoft Azure", by: "Dicoding, Jun 2026" },
        { name: "Implementing Data Science with Microsoft Fabric", by: "Dicoding, Mei 2026" },
        { name: "TOEIC Listening and Reading", by: "International Test Center, Agu 2025" },
        { name: "Siswa Tersertifikasi Gemini", by: "Google for Education, Feb 2026" },
        { name: "Belajar Dasar AI", by: "Dicoding, Nov 2025" },
      ],
    },
    work: {
      title: "Proyek Saya",
      subtitle: "Lihat beberapa proyek terbaru saya",
      photography: "Fotografi",
      photographySubtitle: "Jelajahi koleksi fotografi saya",
      live: "Demo",
      code: "Kode",
      share: "Bagikan",
      copied: "Link disalin",
      shareError: "Tidak bisa membagikan sekarang",
    },
    footer: {
      role: "Full-stack Developer & Fotografer",
      rights: "Seluruh hak cipta dilindungi.",
    },
  },
}

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const stored = window.localStorage.getItem("portfolio-lang") as Language | null
    if (stored === "en" || stored === "id") {
      setLanguage(stored)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem("portfolio-lang", language)
  }, [language])

  const value = useMemo(() => ({ language, setLanguage, t: dictionary[language] }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
