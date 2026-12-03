const siteUrl = "https://souravlayek.com";

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  exclude: ["/server-sitemap.xml", "/api/*"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
  },
  transform: async (config, path) => {
    return {
      loc: path,
      changefreq: "weekly",
      priority: path === "/" ? 1.0 : 0.7,
      lastmod: new Date().toISOString(),
    };
  },
};
