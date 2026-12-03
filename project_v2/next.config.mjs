/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['railing-womanlike-craftily.ngrok-free.dev', 'https://n74bs7sq-3000.inc1.devtunnels.ms', 'http://127.0.0.1:3000/', 'http://localhost:3000/'],

  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
