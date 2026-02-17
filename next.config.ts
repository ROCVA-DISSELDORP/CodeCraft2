/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Site lives at https://<user>.github.io/codecraft2/
  basePath: '/codecraft2',
};

export default nextConfig;