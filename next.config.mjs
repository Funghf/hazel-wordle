const isGithubPages = process.env.GITHUB_PAGES === 'true'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isGithubPages
    ? {
        basePath: '/hazel-wordle',
        assetPrefix: '/hazel-wordle',
      }
    : {}),
}

export default nextConfig
