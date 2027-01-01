/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  webpack: (config, { dev }) => {
    if (dev) {
      // Windows' native fs watcher misses some edits; poll instead so Fast Refresh is reliable.
      config.watchOptions = { poll: 800, aggregateTimeout: 300 }
    }
    return config
  },
}

module.exports = nextConfig
