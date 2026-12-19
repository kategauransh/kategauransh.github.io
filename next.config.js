/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export, so GitHub Pages can host the site.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
