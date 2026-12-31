import { faq } from "./faq"
import { projects } from "./projects"

export const siteUrl = "https://nurjagadmuhammaddani.vercel.app"
export const photoUrl = `${siteUrl}/nur-jagad-muhammad-dani.jpg`
const personId = `${siteUrl}/#person`

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: "Nur Jagad Muhammad Dani",
      mainEntity: { "@id": personId },
      primaryImageOfPage: photoUrl,
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Nur Jagad Muhammad Dani",
      alternateName: ["Agaaa", "Nur Jagad"],
      url: siteUrl,
      image: { "@type": "ImageObject", url: photoUrl, width: 1200, height: 1798, caption: "Nur Jagad Muhammad Dani" },
      jobTitle: "Full-stack Developer",
      description: faq.en[0].a,
      email: "mailto:n.jagadmd@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Kota Malang", addressRegion: "Jawa Timur", addressCountry: "ID" },
      worksFor: [
        { "@type": "Organization", name: "Machine Vision Indonesia" },
        { "@type": "Organization", name: "Youngtive Cipta Nusantara" },
      ],
      alumniOf: { "@type": "EducationalOrganization", name: "SMK Telkom Malang" },
      affiliation: { "@type": "CollegeOrUniversity", name: "Universitas Terbuka" },
      knowsAbout: ["Web development", "ERP systems", "Search engine optimization", "Photography"],
      knowsLanguage: ["id", "en"],
      sameAs: [
        "https://www.linkedin.com/in/nurjagadmuhammaddani",
        "https://github.com/agaajmd",
        "https://www.instagram.com/n.agaaa",
        "https://www.facebook.com/nur.jmd.3",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Nur Jagad Muhammad Dani",
      alternateName: "Agaaa Portfolio",
      publisher: { "@id": personId },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.en.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
    },
    {
      "@type": "ItemList",
      name: "Projects",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/work/${project.slug}`,
        name: project.title,
      })),
    },
  ],
}
