import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://nurjagadmuhammaddani.vercel.app'
  const disallow = ['/private/', '/api/']

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      // Search and AI answer engines are explicitly welcome (AEO / GEO)
      {
        userAgent: ['Googlebot', 'Google-Extended', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Applebot'],
        allow: '/',
        disallow,
      },
    ],
    host: baseUrl,
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
