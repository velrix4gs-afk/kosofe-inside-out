/** @type {import('next-sitemap').IConfig} */
export default {
    siteUrl: 'https://kosofeinsideout.com',
    generateRobotsTxt: true,
    exclude: ['/admin', '/admin/*', '/gallery', '/podcasts', '/videos', '/week-in-review', '/sitemap-articles.xml'],
    robotsTxtOptions: {
        additionalSitemaps: ['https://kosofeinsideout.com/sitemap-articles.xml'],
    },
    sitemapSize: 7000,
};