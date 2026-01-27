import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/private/'], // Protect API and private routes
        },
        sitemap: 'https://spiky-portfolio.vercel.app/sitemap.xml',
    };
}
