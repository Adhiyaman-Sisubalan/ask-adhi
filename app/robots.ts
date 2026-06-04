import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Allow all legitimate crawlers
        userAgent: '*',
        allow: '/',
      },
      {
        // Block OpenAI crawler
        userAgent: 'GPTBot',
        disallow: '/',
      },
      {
        // Block OpenAI ChatGPT crawler
        userAgent: 'ChatGPT-User',
        disallow: '/',
      },
      {
        // Block Common Crawl
        userAgent: 'CCBot',
        disallow: '/',
      },
      {
        // Block Anthropic crawler
        userAgent: 'Claude-Web',
        disallow: '/',
      },
      {
        // Block Google Bard/Gemini crawler
        userAgent: 'Google-Extended',
        disallow: '/',
      },
      {
        // Block Meta AI crawler
        userAgent: 'FacebookBot',
        disallow: '/',
      },
      {
        // Block Cohere crawler
        userAgent: 'cohere-ai',
        disallow: '/',
      },
      {
        // Block Bytedance crawler
        userAgent: 'Bytespider',
        disallow: '/',
      },
      {
        // Block Amazon Alexa crawler
        userAgent: 'Amazonbot',
        disallow: '/',
      },
    ],
    sitemap: 'https://adhiyaman-sisubalan.com/sitemap.xml',
  }
}
