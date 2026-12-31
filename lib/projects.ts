export type ProjectItem = {
  slug: string
  title: string
  description: string
  descriptionId: string
  image?: string
  liveUrl: string
  githubUrl?: string
}

const legacyImageAliases: Record<string, string> = {
  "/WORK/Aegix-Solutions.png": "/WORK/Aegix-solutions.png",
}

export function resolveProjectImagePath(path: string) {
  return legacyImageAliases[path] ?? path
}

export const projects: ProjectItem[] = [
  {
    slug: "aegix-solutions",
    title: "Aegix Solutions",
    description: "A startup that provides IT solutions and services for businesses, including web development, software development, and digital marketing.",
    descriptionId: "Startup penyedia solusi dan layanan IT untuk bisnis, mulai dari pengembangan web, software, hingga pemasaran digital.",
    image: "/WORK/Aegix-solutions.png",
    liveUrl: "https://aegixsolutions.id",
    githubUrl: "https://github.com/agaajmd",
  },
  {
    slug: "aegix-game-station",
    title: "Aegix Game Station",
    description: "A fullstack game station platform with online booking and station management.",
    descriptionId: "Platform game station fullstack dengan booking online dan manajemen unit.",
    image: "/WORK/Aegix-Game-Station.png",
    liveUrl: "https://aegix-game-station.vercel.app/",
    githubUrl: "https://github.com/agaajmd",
  },
  {
    slug: "smart-learning-ecosystem",
    title: "Smart Learning Ecosystem",
    description: "A system for managing school activities such as attendance, grades, and schedules.",
    descriptionId: "Sistem untuk mengelola kegiatan sekolah seperti absensi, nilai, dan jadwal.",
    image: "/WORK/School-management.png",
    liveUrl: "https://aegix-sle.vercel.app/",
    githubUrl: "https://github.com/agaajmd",
  },
  {
    slug: "cognisense-ai",
    title: "Cognisense Ai",
    description: "A smart AI solution for accurate stress test level analysis.",
    descriptionId: "Solusi AI pintar untuk analisis tingkat stres yang akurat.",
    image: "/WORK/cognisense-ai.png",
    liveUrl: "https://cognisense-ai.vercel.app/",
    githubUrl: "https://github.com/agaajmd",
  },
  {
    slug: "cafe-order-by-table",
    title: "Cafe Order by Table",
    description: "A system for customer and admin online ordering and table-side payments.",
    descriptionId: "Sistem pemesanan online dan pembayaran di meja untuk pelanggan dan admin.",
    image: "/WORK/Afif Cafe.png",
    liveUrl: "https://afif-coffee.vercel.app/",
    githubUrl: "https://github.com/agaajmd",
  },
  {
    slug: "take-a-riz-store",
    title: "E-Commerce",
    description: "Take A Riz online store.",
    descriptionId: "Toko online Take A Riz.",
    image: "/WORK/Take A RIz.png",
    liveUrl: "https://take-a-riz-e-commerce.vercel.app/",
    githubUrl: "https://github.com/agaajmd/TakeARizStore",
  },
  {
    slug: "kai-website",
    title: "KAI Website",
    description: "A responsive e-commerce platform for train ticket services.",
    descriptionId: "Platform e-commerce responsif untuk layanan tiket kereta.",
    image: "/WORK/kai.png",
    liveUrl: "https://kai-access-betaaga.vercel.app/",
    githubUrl: "https://github.com/agaajmd/KAI-ACCESS",
  },
  {
    slug: "manual-book-kai-web",
    title: "Manual Book KAI WEB",
    description: "A documentation web app with structured guides and references.",
    descriptionId: "Aplikasi web dokumentasi dengan panduan dan referensi terstruktur.",
    image: "/WORK/manualBook.png",
    liveUrl: "https://manual-book-kai-accessagaaa.vercel.app/",
    githubUrl: "https://github.com/agaajmd/manualBook-KAI_ACCESS",
  },
  {
    slug: "momoflorist",
    title: "Momo Florist",
    image: "/WORK/momo-florist.jpg",
    description: "A digital storefront for a Surabaya flower shop, with local SEO.",
    descriptionId: "Etalase digital untuk toko bunga di Surabaya, lengkap dengan SEO lokal.",
    liveUrl: "https://momoflorist.com",
  },
]

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}
