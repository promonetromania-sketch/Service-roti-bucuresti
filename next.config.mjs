/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/vulcanizare-bucuresti",
        destination: "/vulcanizare-auto-bucuresti",
        permanent: true,
      },
      {
        source: "/vulcanizare-auto",
        destination: "/vulcanizare-auto-bucuresti",
        permanent: true,
      },
      {
        source: "/schimb-anvelope",
        destination: "/schimb-anvelope-bucuresti",
        permanent: true,
      },
      {
        source: "/hotel-anvelope",
        destination: "/hotel-anvelope-bucuresti",
        permanent: true,
      },
      {
        source: "/reparatii-pana",
        destination: "/reparatii-pana-bucuresti",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
