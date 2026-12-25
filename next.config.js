const path = require("path");

const vercelProductionHost = [{ type: "host", value: "wemaad\\.vercel\\.app" }];

module.exports = {
  reactStrictMode: true,
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  sassOptions: {
    includePaths: [path.join(__dirname, "css")],
  },
  trailingSlash: true,
  devIndicators: {
    buildActivity: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  // Next.js page routes are served by the Next.js runtime on Vercel, so the
  // matching vercel.json host rule never runs for HTML pages. Keep this host
  // scoped so preview URLs, www.wemaad.net, and local dev stay unchanged.
  async redirects() {
    return [
      {
        source: "/",
        has: vercelProductionHost,
        destination: "https://www.wemaad.net/",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: vercelProductionHost,
        destination: "https://www.wemaad.net/:path*",
        statusCode: 301,
      },
    ];
  },
};
