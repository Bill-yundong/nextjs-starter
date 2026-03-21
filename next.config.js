/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // 允许 Unsplash 的图片域名
    domains: ['images.unsplash.com', 'via.assets.so'],
  },
}

module.exports = nextConfig