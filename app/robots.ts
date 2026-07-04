import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				// Permissive by design: search engines AND AI crawlers/answer
				// engines (GPTBot, ClaudeBot, PerplexityBot, Google-Extended,
				// CCBot, etc.) are all welcome — discoverability is the goal.
				userAgent: '*',
				allow: '/',
			},
		],
		sitemap: 'https://adhiyaman-sisubalan.com/sitemap.xml',
	}
}
