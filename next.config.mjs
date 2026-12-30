/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      // Prefer www permanently (301/308) so Google does not treat apex as a duplicate.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'hazel.rocks' }],
        destination: 'https://www.hazel.rocks/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
